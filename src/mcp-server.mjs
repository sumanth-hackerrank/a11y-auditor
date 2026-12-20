#!/usr/bin/env node
// MCP server: lets an AI assistant (Claude Code, Claude Desktop, Cursor, Codex and others) run the auditor.
// Every audit runs in its own child process with the same scripts as the command line, so results match.
// The verdicts still come from the scripted checks; the assistant only starts runs and reads results.
import { spawn } from "node:child_process";
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { supportedUrl } from "./files.mjs";
import { checkpointForAxeRule, speechCheckpoints, speechRules } from "./speech-rules.mjs";
import { version } from "./cli.mjs";

const script = (name) => fileURLToPath(new URL(name, import.meta.url));
const findingResults = new Set(["fail", "needs-review", "advisory", "inconclusive", "blocked"]);
const readersHere = { darwin: ["voiceover"], win32: ["nvda"] };

export function settings(env = process.env, cwd = process.cwd()) {
  const timeoutMs = Number(env.A11Y_MCP_TIMEOUT_MS ?? 15 * 60_000);
  if (!Number.isInteger(timeoutMs) || timeoutMs < 10_000 || timeoutMs > 4 * 60 * 60_000) throw new Error("A11Y_MCP_TIMEOUT_MS must be 10000 to 14400000 ms.");
  return { root: resolve(cwd, env.A11Y_MCP_RESULTS ?? "results/mcp"), timeoutMs, allowLocal: env.A11Y_MCP_ALLOW_LOCAL === "1" };
}

// Only http and https pages; local and private addresses need A11Y_MCP_ALLOW_LOCAL=1, because an assistant can be steered by what it reads.
export function checkUrl(value, { allowLocal = false } = {}) {
  const url = supportedUrl(value);
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  const local = host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host === "0.0.0.0" || host === "::1"
    || /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^169\.254\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    || /^f[cd][0-9a-f]{2}:/.test(host) || /^fe80:/.test(host);
  if (local && !allowLocal) throw new Error(`${url.host} is a local or private address. Set A11Y_MCP_ALLOW_LOCAL=1 for the MCP server to audit it.`);
  return url;
}

// A path the assistant names must stay inside the results folder or the working folder, and be a JSON file.
export function insideFolder(file, folders) {
  const full = resolve(file);
  const ok = folders.some((folder) => {
    const rest = relative(folder, full);
    return rest && !rest.startsWith(`..${sep}`) && rest !== ".." && !isAbsolute(rest);
  });
  if (!ok) throw new Error(`${file} is outside ${folders.join(" and ")}.`);
  return full;
}

export function runFolder(root, tool, now = new Date()) {
  return join(root, `${now.toISOString().replace(/[:.]/g, "-")}-${tool}`);
}

// One child at a time: two screen reader runs at once would mix their speech.
let queue = Promise.resolve();
export function exclusive(task) {
  const next = queue.then(task, task);
  queue = next.catch(() => {});
  return next;
}

export function runScript(name, args, { timeoutMs, cwd = process.cwd(), spawnFn = spawn } = {}) {
  return new Promise((resolvePromise) => {
    // The child's output goes to us, never to stdout: stdout carries the MCP messages.
    const child = spawnFn(process.execPath, [script(name), ...args], { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    const keep = (chunk) => { output = (output + chunk).slice(-20_000); };
    child.stdout?.on("data", keep);
    child.stderr?.on("data", keep);
    const timer = setTimeout(() => { keep(`\nStopped after ${Math.round(timeoutMs / 1000)} seconds.`); child.kill("SIGTERM"); }, timeoutMs);
    child.on("error", (error) => { clearTimeout(timer); resolvePromise({ code: 2, output: `${output}\n${error.message}` }); });
    child.on("exit", (code, signal) => { clearTimeout(timer); resolvePromise({ code: code ?? (signal ? 2 : 0), output }); });
  });
}

const shorten = (text, size = 400) => (text && text.length > size ? `${text.slice(0, size - 1)}…` : text ?? null);

export function findingsOf(json, { results = [...findingResults], limit = 50 } = {}) {
  const runs = Array.isArray(json) ? json : [json];
  const wanted = new Set(results);
  const all = runs.flatMap((run) => (run.checks ?? []).filter((check) => wanted.has(check.result)).map((check) => ({
    page: run.case ?? null,
    id: check.id ?? check.rule?.id ?? null,
    result: check.result,
    severity: check.rule?.severity ?? check.severity ?? null,
    checkpoint: check.checkpoint ?? null,
    selector: shorten(check.selector, 200),
    summary: shorten(check.reason ?? check.summary ?? check.rule?.help),
    fix: check.suggestedFix ? { explanation: check.suggestedFix.explanation, after: shorten(check.suggestedFix.after, 600), verified: check.suggestedFix.verified ?? null } : null,
    step: check.step ?? null,
  })));
  return { total: all.length, shown: Math.min(all.length, limit), findings: all.slice(0, limit) };
}

export function summaryOf(json) {
  const runs = Array.isArray(json) ? json : [json];
  const count = (result) => runs.reduce((sum, run) => sum + (run.checks ?? []).filter((check) => check.result === result).length, 0);
  return {
    pages: runs.map((run) => ({ page: run.case, result: run.result, errors: (run.errors ?? []).slice(0, 5) })),
    counts: { fail: count("fail"), needsReview: count("needs-review"), advisory: count("advisory"), inconclusive: count("inconclusive"), pass: count("pass") },
    checkpoints: runs.flatMap((run) => (run.checkpoints ?? []).filter(({ result }) => result && result !== "pass").map(({ id, title, result }) => ({ id, title, result }))).slice(0, 40),
  };
}

let axeRules = null;
async function axeRule(id) {
  axeRules ??= (await import("axe-core")).default.getRules();
  return axeRules.find((rule) => rule.ruleId === id);
}

export async function explain(id) {
  const own = speechRules[id];
  if (own) {
    const checkpoint = speechCheckpoints[own.checkpoint];
    return { id, source: "auditor rule", checkpoint: own.checkpoint, title: checkpoint?.title ?? null, severity: own.severity ?? null, usualResult: own.result,
      help: own.help, fix: own.fix ?? [], verify: own.verify ?? [], understanding: checkpoint?.slug ? `https://www.w3.org/WAI/WCAG22/Understanding/${checkpoint.slug}` : null };
  }
  const axe = await axeRule(id);
  if (axe) {
    const checkpoint = checkpointForAxeRule(id);
    return { id, source: "axe-core rule", checkpoint: checkpoint ?? null, title: checkpoint ? speechCheckpoints[checkpoint]?.title ?? null : null,
      help: axe.help, description: axe.description, moreInfo: axe.helpUrl, tags: axe.tags };
  }
  return null;
}

const text = (value) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] });
const failure = (message) => ({ isError: true, content: [{ type: "text", text: message }] });

async function readReport(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

async function finished(tool, folder, report, { code, output }) {
  let json = null;
  try {
    json = await readReport(report);
  } catch {
    return failure(`The ${tool} run ended with code ${code} and wrote no report.\n\n${output.slice(-3000)}`);
  }
  return text({
    exitCode: code,
    meaning: code === 0 ? "no failures" : code === 1 ? "failures found" : "the run could not finish; see log",
    report: report.replace(/\.json$/i, ".html"),
    evidence: report,
    folder,
    ...summaryOf(json),
    topFindings: findingsOf(json, { limit: 15 }).findings,
    log: output.split("\n").slice(-25).join("\n"),
  });
}

export function createServer(options = settings()) {
  const server = new McpServer({ name: "deque-a11y-auditor", version: version() }, {
    instructions: "Accessibility audits for web pages with VoiceOver, NVDA, a virtual screen reader, or browser-only checks. "
      + "Start with audit_page for a page, run_test_case for an authored journey, then list_findings and explain_rule. "
      + "Verdicts come from scripted checks; AI findings are advisory and marked as such.",
  });
  const folders = () => [options.root, process.cwd()];

  server.registerTool("audit_page", {
    title: "Audit a page",
    description: "Scan one web page with no test case: axe-core rules, keyboard and focus checks, and the speech rules. Takes about a minute. Returns counts, top findings, and the HTML report path.",
    inputSchema: {
      url: z.string().describe("The page, an http or https address."),
      button: z.string().optional().describe("Also scan the page after pressing the button with this accessible name."),
      max_tabs: z.number().int().min(1).max(1000).optional().describe("Most Tab presses on the page (default 120)."),
      explore: z.number().int().min(0).max(2000).optional().describe("Random key presses after the scan, to find dialogs that trap or lose focus (default 0)."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ url, button, max_tabs: maxTabs, explore }) => {
    let address;
    try { address = checkUrl(url, options); } catch (error) { return failure(error.message); }
    const folder = runFolder(options.root, "audit-page");
    await mkdir(folder, { recursive: true });
    const report = join(folder, "discovery.json");
    const args = ["--url", address.href, "--report", report, ...(button ? ["--button", button] : []), ...(maxTabs ? ["--max-tabs", String(maxTabs)] : []), ...(explore ? ["--explore", String(explore)] : [])];
    return finished("audit_page", folder, report, await exclusive(() => runScript("discover.mjs", args, options)));
  });

  server.registerTool("run_test_case", {
    title: "Run a test case",
    description: "Run an authored test case (a JSON journey of key presses and expected speech). reader picks who listens: browser-only (any computer), virtual (a simulated reader, any computer), voiceover (macOS) or nvda (Windows). A real reader takes over this computer's speech and keyboard while it runs.",
    inputSchema: {
      case_file: z.string().describe("Path to the case JSON, for example cases/candidates.json."),
      reader: z.enum(["browser-only", "virtual", "voiceover", "nvda"]).default("browser-only"),
      url: z.string().optional().describe("Run the case against this page instead of the one in the case file."),
      video: z.enum(["off", "failures", "all"]).optional().describe("Record a video of the run (default off)."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ case_file: caseFile, reader, url, video }) => {
    let file;
    let address;
    try {
      file = insideFolder(caseFile, folders());
      if (!/\.json$/i.test(file)) throw new Error("The case file must be a .json file.");
      await stat(file);
      if (url) address = checkUrl(url, options);
      if (["voiceover", "nvda"].includes(reader) && !(readersHere[process.platform] ?? []).includes(reader)) {
        throw new Error(`${reader === "voiceover" ? "VoiceOver needs macOS" : "NVDA needs Windows"}. On this computer use browser-only or virtual${readersHere[process.platform] ? `, or ${readersHere[process.platform][0]}` : ""}.`);
      }
    } catch (error) {
      return failure(error.message);
    }
    const folder = runFolder(options.root, "test-case");
    await mkdir(folder, { recursive: true });
    const report = join(folder, "audit.json");
    const args = ["--case", file, "--report", report, "--html", join(folder, "audit.html"), "--xlsx", join(folder, "audit.xlsx"),
      ...(reader === "browser-only" ? ["--browser-only"] : reader === "virtual" ? ["--reader", "virtual"] : []),
      ...(address ? ["--url", address.href] : []), ...(video ? ["--video", video] : [])];
    return finished("run_test_case", folder, report, await exclusive(() => runScript("audit.mjs", args, options)));
  });

  server.registerTool("reading_order", {
    title: "Read a page with the screen reader",
    description: "Read a page from start to end with VoiceOver (macOS) or NVDA (Windows) and check that the reading order follows the screen. Takes over this computer's speech while it runs.",
    inputSchema: {
      url: z.string(),
      items: z.number().int().min(1).max(2000).optional().describe("Most items to read (default 200)."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ url, items }) => {
    if (!readersHere[process.platform]) return failure("The read-through needs VoiceOver on macOS or NVDA on Windows. Use audit_page here instead.");
    let address;
    try { address = checkUrl(url, options); } catch (error) { return failure(error.message); }
    const folder = runFolder(options.root, "reading-order");
    await mkdir(folder, { recursive: true });
    const report = join(folder, "reading-order.json");
    return finished("reading_order", folder, report, await exclusive(() => runScript("reading-order.mjs", ["--url", address.href, "--report", report, ...(items ? ["--items", String(items)] : [])], options)));
  });

  server.registerTool("list_findings", {
    title: "List findings",
    description: "List the findings in a saved report (the evidence JSON a run returned). Filter by result.",
    inputSchema: {
      report: z.string().describe("Path to the evidence JSON, as a run returned it."),
      results: z.array(z.enum(["fail", "needs-review", "advisory", "inconclusive", "blocked", "pass"])).optional().describe("Which results to list (default: everything but pass)."),
      limit: z.number().int().min(1).max(500).optional(),
    },
    annotations: { readOnlyHint: true },
  }, async ({ report, results, limit }) => {
    try {
      const file = insideFolder(report, folders());
      if (!/\.json$/i.test(file)) throw new Error("Give the evidence .json file.");
      return text(findingsOf(await readReport(file), { results, limit }));
    } catch (error) {
      return failure(error.message);
    }
  });

  server.registerTool("explain_rule", {
    title: "Explain a rule",
    description: "Explain a finding's rule id (an axe-core rule such as label, or an auditor rule such as kb-skip-link): what it means, the Deque checkpoint, how to fix it and how to check the fix by hand.",
    inputSchema: { rule: z.string().min(1).max(80) },
    annotations: { readOnlyHint: true },
  }, async ({ rule }) => {
    const found = await explain(rule.trim());
    return found ? text(found) : failure(`No rule called "${rule}". Rule ids look like label, color-contrast, or kb-skip-link.`);
  });

  server.registerTool("list_runs", {
    title: "List recent runs",
    description: "List the runs this server saved, newest first, with each run's evidence files.",
    inputSchema: { limit: z.number().int().min(1).max(100).optional() },
    annotations: { readOnlyHint: true },
  }, async ({ limit = 20 }) => {
    const names = await readdir(options.root).catch(() => []);
    const runs = [];
    for (const name of names.sort().reverse().slice(0, limit)) {
      const files = await readdir(join(options.root, name)).catch(() => []);
      runs.push({ folder: join(options.root, name), evidence: files.filter((file) => /^[a-z-]+\.json$/.test(file)).map((file) => join(options.root, name, file)) });
    }
    return text({ root: options.root, runs });
  });

  server.registerTool("selftest", {
    title: "Run the self-test",
    description: "Scan the bundled practice site, where every page has one planted bug, and report how many were caught. Shows whether the auditor works on this computer.",
    inputSchema: {},
    annotations: { readOnlyHint: true },
  }, async () => {
    const folder = runFolder(options.root, "selftest");
    await mkdir(folder, { recursive: true });
    const { code, output } = await exclusive(() => runScript("selftest.mjs", ["--output", folder], options));
    try {
      return text({ exitCode: code, folder, ...JSON.parse(await readFile(join(folder, "summary.json"), "utf8")) });
    } catch {
      return failure(`The self-test ended with code ${code}.\n\n${output.slice(-3000)}`);
    }
  });

  return server;
}

async function main() {
  const options = settings();
  await mkdir(options.root, { recursive: true });
  const server = createServer(options);
  await server.connect(new StdioServerTransport());
  console.error(`deque-a11y-auditor MCP server ${version()} ready; runs are saved in ${options.root}`);
}

if (import.meta.main) main().catch((error) => { console.error(error.message); process.exitCode = 2; });
