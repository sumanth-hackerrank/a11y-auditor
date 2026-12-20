#!/usr/bin/env node
// MCP server: lets an AI assistant (Claude Code, Claude Desktop, Cursor, Codex and others) run the auditor.
// Every audit runs in its own child process with the same scripts as the command line, so results match.
// The verdicts still come from the scripted checks; the assistant only starts runs and reads results.
import { spawn, spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { mkdir, readFile, readdir } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { isAbsolute, join, parse, relative, resolve, sep } from "node:path";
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

// The working folder is where case files are read from. A server started from the root or the home folder,
// as some assistants do, gets no working folder unless A11Y_MCP_WORKSPACE names one, so it cannot read the whole disk.
export function settings(env = process.env, cwd = process.cwd(), { home = homedir(), temp = tmpdir() } = {}) {
  const timeoutMs = Number(env.A11Y_MCP_TIMEOUT_MS ?? 15 * 60_000);
  if (!Number.isInteger(timeoutMs) || timeoutMs < 10_000 || timeoutMs > 4 * 60 * 60_000) throw new Error("A11Y_MCP_TIMEOUT_MS must be 10000 to 14400000 ms.");
  const tooWide = (folder) => folder === parse(folder).root || folder === resolve(home);
  let workspace = null;
  if (env.A11Y_MCP_WORKSPACE) {
    workspace = resolve(cwd, env.A11Y_MCP_WORKSPACE);
    if (tooWide(workspace)) throw new Error("A11Y_MCP_WORKSPACE must be a project folder, not the root or the home folder.");
  } else if (!tooWide(resolve(cwd))) {
    workspace = resolve(cwd);
  }
  const root = env.A11Y_MCP_RESULTS ? resolve(workspace ?? cwd, env.A11Y_MCP_RESULTS) : workspace ? join(workspace, "results", "mcp") : join(temp, "deque-a11y-auditor-mcp");
  return { root, workspace, timeoutMs, allowLocal: env.A11Y_MCP_ALLOW_LOCAL === "1" };
}

// An IPv4 address as four numbers, from dotted text or from the last 32 bits of an IPv6 address.
function ipv4Parts(host) {
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return host.split(".").map(Number);
  // The URL parser writes [::ffff:127.0.0.1] as ::ffff:7f00:1 and [::127.0.0.1] as ::7f00:1.
  const tail = host.match(/^::(?:ffff:(?:0:)?)?([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (!tail) return null;
  const [high, low] = [parseInt(tail[1], 16), parseInt(tail[2], 16)];
  return [high >> 8, high & 255, low >> 8, low & 255];
}

export function privateHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, "").toLowerCase().replace(/\.+$/, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal") || host.endsWith(".home.arpa")) return true;
  const v4 = ipv4Parts(host);
  if (v4) {
    const [a, b] = v4;
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
      || (a === 100 && b >= 64 && b <= 127) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
  }
  if (host.includes(":")) {
    if (/^[0:]*$/.test(host) || /^[0:]*1$/.test(host)) return true;
    const first = parseInt(host.split(":")[0] || "0", 16);
    return (first & 0xfe00) === 0xfc00 || (first & 0xffc0) === 0xfe80 || (first & 0xff00) === 0xff00;
  }
  return false;
}

// Only http and https pages; local and private addresses need A11Y_MCP_ALLOW_LOCAL=1, because an assistant can be steered by what it reads.
// A public name that resolves to a private address is not caught here.
export function checkUrl(value, { allowLocal = false } = {}) {
  const url = supportedUrl(value);
  if (privateHost(url.hostname) && !allowLocal) throw new Error(`${url.host} is a local or private address. Set A11Y_MCP_ALLOW_LOCAL=1 for the MCP server to audit it.`);
  return url;
}

const real = (path) => {
  try {
    return realpathSync.native(path);
  } catch {
    return resolve(path);
  }
};

// A path the assistant names must stay inside the allowed folders after links are followed.
export function insideFolder(file, folders, base = folders.at(-1) ?? process.cwd()) {
  let full;
  try {
    full = realpathSync.native(resolve(base, file));
  } catch {
    throw new Error(`${file} was not found.`);
  }
  const ok = folders.filter(Boolean).some((folder) => {
    const rest = relative(real(folder), full);
    return rest && !rest.startsWith(`..${sep}`) && rest !== ".." && !isAbsolute(rest);
  });
  if (!ok) throw new Error(`${file} is outside ${folders.filter(Boolean).join(" and ")}.`);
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

// Stops a child and everything it started; on Windows that takes taskkill, which also ends the browser and NVDA's helper.
export function stopTree(child, { platform = process.platform, run = spawnSync } = {}) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  if (platform === "win32" && child.pid) run("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else child.kill("SIGTERM");
}

export function runScript(name, args, { timeoutMs, cwd = process.cwd(), spawnFn = spawn, signal = null, graceMs = 10_000, onTick = null, tickMs = 20_000, platform = process.platform } = {}) {
  return new Promise((resolvePromise) => {
    if (signal?.aborted) return resolvePromise({ code: 2, output: "Cancelled before it started." });
    // The child's output goes to us, never to stdout: stdout carries the MCP messages.
    const child = spawnFn(process.execPath, [script(name), ...args], { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    let settled = false;
    const keep = (chunk) => { output = (output + chunk).slice(-20_000); };
    child.stdout?.on("data", keep);
    child.stderr?.on("data", keep);
    const timers = [];
    const finish = (code) => {
      if (settled) return;
      settled = true;
      for (const timer of timers) clearTimeout(timer);
      clearInterval(ticker);
      signal?.removeEventListener("abort", cancel);
      resolvePromise({ code, output });
    };
    // A child that ignores the first stop is killed, and the call ends either way, so later runs never wait on it.
    const stop = (why) => {
      keep(`\n${why}`);
      stopTree(child, { platform });
      timers.push(setTimeout(() => {
        try { child.kill("SIGKILL"); } catch {}
        timers.push(setTimeout(() => finish(2), 2_000));
      }, graceMs));
    };
    const cancel = () => stop("Cancelled by the assistant.");
    signal?.addEventListener("abort", cancel, { once: true });
    timers.push(setTimeout(() => stop(`Stopped after ${Math.round(timeoutMs / 1000)} seconds.`), timeoutMs));
    const started = Date.now();
    const ticker = onTick ? setInterval(() => onTick(Math.round((Date.now() - started) / 1000)), tickMs) : null;
    child.on("error", (error) => { keep(`\n${error.message}`); finish(2); });
    child.on("close", (code, killed) => finish(code ?? (killed ? 2 : 0)));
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
  const folders = [options.root, options.workspace].filter(Boolean);
  const base = options.workspace ?? options.root;
  // Assistants that asked for progress hear about long runs, so they do not give up on them.
  const progress = (extra, label) => {
    const token = extra?._meta?.progressToken;
    if (token === undefined) return null;
    let count = 0;
    return (seconds) => extra.sendNotification({ method: "notifications/progress", params: { progressToken: token, progress: ++count, message: `${label}: ${seconds} seconds so far` } }).catch(() => {});
  };
  const runFor = (extra, label, name, args) => exclusive(() => runScript(name, args, {
    timeoutMs: options.timeoutMs, cwd: base, signal: extra?.signal, onTick: progress(extra, label),
  }));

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
  }, async ({ url, button, max_tabs: maxTabs, explore }, extra) => {
    let address;
    try { address = checkUrl(url, options); } catch (error) { return failure(error.message); }
    const folder = runFolder(options.root, "audit-page");
    await mkdir(folder, { recursive: true });
    const report = join(folder, "discovery.json");
    // Values go after "=", so one that starts with a dash is never read as an option.
    const args = [`--url=${address.href}`, `--report=${report}`, ...(button ? [`--button=${button}`] : []), ...(maxTabs ? [`--max-tabs=${maxTabs}`] : []), ...(explore ? [`--explore=${explore}`] : [])];
    return finished("audit_page", folder, report, await runFor(extra, "Scanning the page", "discover.mjs", args));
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
  }, async ({ case_file: caseFile, reader, url, video }, extra) => {
    let file;
    let address;
    try {
      if (!options.workspace) throw new Error("This server has no working folder, so it reads no case files. Start it from the project folder, or set A11Y_MCP_WORKSPACE.");
      file = insideFolder(caseFile, folders, base);
      if (!/\.json$/i.test(file)) throw new Error("The case file must be a .json file.");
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
    const args = [`--case=${file}`, `--report=${report}`, `--html=${join(folder, "audit.html")}`, `--xlsx=${join(folder, "audit.xlsx")}`,
      ...(reader === "browser-only" ? ["--browser-only"] : reader === "virtual" ? ["--reader=virtual"] : []),
      ...(address ? [`--url=${address.href}`] : []), ...(video ? [`--video=${video}`] : [])];
    return finished("run_test_case", folder, report, await runFor(extra, "Running the test case", "audit.mjs", args));
  });

  server.registerTool("reading_order", {
    title: "Read a page with the screen reader",
    description: "Read a page from start to end with VoiceOver (macOS) or NVDA (Windows) and check that the reading order follows the screen. Takes over this computer's speech while it runs.",
    inputSchema: {
      url: z.string(),
      items: z.number().int().min(1).max(2000).optional().describe("Most items to read (default 200)."),
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ url, items }, extra) => {
    if (!readersHere[process.platform]) return failure("The read-through needs VoiceOver on macOS or NVDA on Windows. Use audit_page here instead.");
    let address;
    try { address = checkUrl(url, options); } catch (error) { return failure(error.message); }
    const folder = runFolder(options.root, "reading-order");
    await mkdir(folder, { recursive: true });
    const report = join(folder, "reading-order.json");
    return finished("reading_order", folder, report, await runFor(extra, "Reading the page", "reading-order.mjs", [`--url=${address.href}`, `--report=${report}`, ...(items ? [`--items=${items}`] : [])]));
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
      const file = insideFolder(report, folders, base);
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
  }, async (_args, extra) => {
    const folder = runFolder(options.root, "selftest");
    await mkdir(folder, { recursive: true });
    const { code, output } = await runFor(extra, "Running the self-test", "selftest.mjs", [`--output=${folder}`]);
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
  console.error(`deque-a11y-auditor MCP server ${version()} ready; runs are saved in ${options.root}${options.workspace ? `; case files are read from ${options.workspace}` : "; no working folder, so no case files are read"}`);
}

if (import.meta.main) main().catch((error) => { console.error(error.message); process.exitCode = 2; });
