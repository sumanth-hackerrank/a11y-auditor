import { test } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { commands, doctor, run, usage, version } from "../src/cli.mjs";
import { checkUrl, createServer, exclusive, explain, findingsOf, insideFolder, runFolder, settings, summaryOf } from "../src/mcp-server.mjs";

const src = (file) => fileURLToPath(new URL(`../src/${file}`, import.meta.url));

test("every CLI command points at a script that exists", () => {
  for (const [name, { script }] of Object.entries(commands)) assert.ok(existsSync(src(script)), `${name} -> ${script}`);
});

test("usage lists every command and the version", () => {
  const text = usage();
  assert.match(text, new RegExp(`deque-a11y-auditor ${version().replaceAll(".", "\\.")}`));
  for (const name of [...Object.keys(commands), "doctor"]) assert.match(text, new RegExp(`\\n  ${name} `));
});

test("doctor flags an old Node and reports the platform's reader", async () => {
  const old = await doctor({ node: "20.1.0", platform: "linux", env: {} });
  assert.equal(old.ok, false);
  assert.match(old.lines[0], /^missing: Node 20\.1\.0 \(needs 24 or later\)/);
  assert.ok(old.lines.some((line) => /no screen reader on this system/.test(line)));
  assert.ok(old.lines.some((line) => /AI checks off/.test(line)));
  const mac = await doctor({ node: "24.0.0", platform: "darwin", env: {} });
  assert.ok(mac.lines.some((line) => /VoiceOver audits run/.test(line)));
  const windows = await doctor({ node: "24.0.0", platform: "win32", env: {} });
  assert.ok(windows.lines.some((line) => /NVDA audits run/.test(line)));
});

test("run passes the arguments through and returns the child's exit code", async () => {
  const calls = [];
  const fake = (command, args, options) => {
    calls.push({ command, args, options });
    const child = new EventEmitter();
    child.kill = () => {};
    setImmediate(() => child.emit("exit", 1, null));
    return child;
  };
  let exited = null;
  const code = await run("discover", ["--url", "https://example.com", "--max-tabs", "5"], { spawnFn: fake, exit: (value) => { exited = value; } });
  assert.equal(code, 1);
  assert.equal(exited, 1);
  assert.equal(calls[0].command, process.execPath);
  assert.deepEqual(calls[0].args, [src("discover.mjs"), "--url", "https://example.com", "--max-tabs", "5"]);
  assert.equal(calls[0].options.stdio, "inherit");
});

test("run reports a killed child as a run that could not finish", async () => {
  const fake = () => {
    const child = new EventEmitter();
    child.kill = () => {};
    setImmediate(() => child.emit("exit", null, "SIGTERM"));
    return child;
  };
  assert.equal(await run("audit", [], { spawnFn: fake, exit: () => {} }), 2);
});

test("settings read the environment and refuse a silly timeout", () => {
  const values = settings({ A11Y_MCP_RESULTS: "out", A11Y_MCP_TIMEOUT_MS: "60000", A11Y_MCP_ALLOW_LOCAL: "1" }, "/work");
  assert.deepEqual(values, { root: resolve("/work", "out"), timeoutMs: 60000, allowLocal: true });
  assert.equal(settings({}, "/work").allowLocal, false);
  assert.throws(() => settings({ A11Y_MCP_TIMEOUT_MS: "5" }), /A11Y_MCP_TIMEOUT_MS/);
  assert.throws(() => settings({ A11Y_MCP_TIMEOUT_MS: "abc" }), /A11Y_MCP_TIMEOUT_MS/);
});

test("checkUrl keeps local and private addresses out unless allowed", () => {
  assert.equal(checkUrl("https://example.com/a").host, "example.com");
  for (const address of ["http://localhost:3000", "http://127.0.0.1/", "http://10.1.2.3", "http://192.168.0.9", "http://172.20.0.1", "http://169.254.169.254/latest", "http://[::1]/", "http://app.local/", "http://0.0.0.0/", "http://[fd12::1]/"]) {
    assert.throws(() => checkUrl(address), /local or private address/, address);
    assert.ok(checkUrl(address, { allowLocal: true }));
  }
  assert.equal(checkUrl("http://172.32.0.1/").hostname, "172.32.0.1");
  assert.throws(() => checkUrl("file:///etc/passwd", { allowLocal: true }), /HTTP or HTTPS/);
  assert.throws(() => checkUrl("https://user:pw@example.com"), /credentials/);
});

test("insideFolder refuses paths that leave the allowed folders", () => {
  const root = resolve("/work/results");
  assert.equal(insideFolder("/work/results/a/b.json", [root]), resolve("/work/results/a/b.json"));
  assert.throws(() => insideFolder("/work/results/../secret.json", [root]), /outside/);
  assert.throws(() => insideFolder("/etc/passwd", [root]), /outside/);
  assert.throws(() => insideFolder("/work/results", [root]), /outside/);
  assert.throws(() => insideFolder("/work/results-other/x.json", [root]), /outside/);
});

test("runFolder makes a sortable, file-safe name", () => {
  assert.equal(runFolder("/r", "audit-page", new Date("2026-12-20T07:01:02.345Z")), join("/r", "2026-12-20T07-01-02-345Z-audit-page"));
});

test("exclusive runs one task at a time and survives a failure", async () => {
  const order = [];
  const slow = (name, ms, fail = false) => () => new Promise((done, reject) => {
    order.push(`start ${name}`);
    setTimeout(() => { order.push(`end ${name}`); fail ? reject(new Error(name)) : done(name); }, ms);
  });
  const results = await Promise.allSettled([exclusive(slow("a", 20, true)), exclusive(slow("b", 5)), exclusive(slow("c", 1))]);
  assert.deepEqual(order, ["start a", "end a", "start b", "end b", "start c", "end c"]);
  assert.equal(results[0].status, "rejected");
  assert.equal(results[2].value, "c");
});

const sample = [
  { case: "Landing page", result: "fail", errors: [], checkpoints: [{ id: "4.1.2.a", title: "Name, Role, Value", result: "fail" }, { id: "2.4.2.a", title: "Titles", result: "pass" }], checks: [
    { id: "label", result: "fail", selector: "[\"#email\"]", summary: "Fix any of the following", rule: { id: "label", severity: "Critical", help: "Form elements must have labels" }, checkpoint: "4.1.2.a", suggestedFix: { explanation: "Give the field a label.", after: "<label for=\"email\">Email</label>", verified: true }, step: 1 },
    { id: "kb-skip-link", result: "needs-review", reason: "The skip link does not move focus." },
    { id: "keyboard-trace", result: "observed" },
    { id: "region", result: "advisory", summary: "x".repeat(500) },
    { id: "title", result: "pass" },
  ] },
];

test("findingsOf lists what needs attention, in report order", () => {
  const all = findingsOf(sample);
  assert.equal(all.total, 3);
  assert.deepEqual(all.findings.map(({ id }) => id), ["label", "kb-skip-link", "region"]);
  assert.deepEqual(all.findings[0].fix, { explanation: "Give the field a label.", after: "<label for=\"email\">Email</label>", verified: true });
  assert.equal(all.findings[0].severity, "Critical");
  assert.equal(all.findings[2].summary.length, 400);
  assert.equal(findingsOf(sample, { results: ["pass"] }).findings[0].id, "title");
  const one = findingsOf(sample, { limit: 1 });
  assert.equal(one.total, 3);
  assert.equal(one.shown, 1);
  assert.equal(one.findings.length, 1);
  assert.equal(findingsOf(sample[0]).total, 3);
});

test("summaryOf counts results and keeps checkpoints that did not pass", () => {
  const summary = summaryOf(sample);
  assert.deepEqual(summary.counts, { fail: 1, needsReview: 1, advisory: 1, inconclusive: 0, pass: 1 });
  assert.deepEqual(summary.checkpoints, [{ id: "4.1.2.a", title: "Name, Role, Value", result: "fail" }]);
  assert.deepEqual(summary.pages, [{ page: "Landing page", result: "fail", errors: [] }]);
});

test("explain knows the auditor's own rules and axe-core's", async () => {
  const own = await explain("kb-skip-link");
  assert.equal(own.source, "auditor rule");
  assert.equal(own.checkpoint, "2.4.1.a");
  assert.ok(own.fix.length > 0 && own.verify.length > 0);
  assert.match(own.understanding, /^https:\/\/www\.w3\.org\/WAI\/WCAG22\/Understanding\//);
  const axe = await explain("label");
  assert.equal(axe.source, "axe-core rule");
  assert.equal(axe.checkpoint, "4.1.2.a");
  assert.match(axe.moreInfo, /dequeuniversity\.com/);
  assert.equal(await explain("no-such-rule"), null);
});

async function connected(options) {
  const server = createServer(options);
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: "test", version: "1.0.0" });
  await Promise.all([server.connect(serverSide), client.connect(clientSide)]);
  return { client, close: async () => { await client.close(); await server.close(); } };
}

test("the MCP server lists its tools with schemas", async () => {
  const { client, close } = await connected({ root: join(tmpdir(), "a11y-mcp-none"), timeoutMs: 60_000, allowLocal: false });
  try {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(({ name }) => name).sort(), ["audit_page", "explain_rule", "list_findings", "list_runs", "reading_order", "run_test_case", "selftest"]);
    const audit = tools.find(({ name }) => name === "audit_page");
    assert.deepEqual(audit.inputSchema.required, ["url"]);
    assert.equal(audit.annotations.readOnlyHint, true);
    const caseTool = tools.find(({ name }) => name === "run_test_case");
    assert.deepEqual(caseTool.inputSchema.properties.reader.enum, ["browser-only", "virtual", "voiceover", "nvda"]);
  } finally {
    await close();
  }
});

test("the MCP tools answer, and refuse what they should, without a browser", async () => {
  const root = await mkdtemp(join(process.cwd(), ".mcp-test-"));
  const { client, close } = await connected({ root, timeoutMs: 60_000, allowLocal: false });
  try {
    const report = join(root, "run", "discovery.json");
    await mkdir(join(root, "run"), { recursive: true });
    await writeFile(report, JSON.stringify(sample));
    const listed = await client.callTool({ name: "list_findings", arguments: { report, results: ["fail"] } });
    assert.equal(listed.isError, undefined);
    assert.equal(JSON.parse(listed.content[0].text).findings[0].id, "label");

    const outside = await client.callTool({ name: "list_findings", arguments: { report: resolve("/etc/passwd") } });
    assert.equal(outside.isError, true);
    assert.match(outside.content[0].text, /outside/);

    const explained = await client.callTool({ name: "explain_rule", arguments: { rule: "label" } });
    assert.equal(JSON.parse(explained.content[0].text).checkpoint, "4.1.2.a");
    const unknown = await client.callTool({ name: "explain_rule", arguments: { rule: "nope" } });
    assert.equal(unknown.isError, true);

    const local = await client.callTool({ name: "audit_page", arguments: { url: "http://127.0.0.1:9/" } });
    assert.equal(local.isError, true);
    assert.match(local.content[0].text, /A11Y_MCP_ALLOW_LOCAL=1/);

    const wrongReader = await client.callTool({ name: "run_test_case", arguments: { case_file: "cases/candidates.json", reader: process.platform === "darwin" ? "nvda" : "voiceover" } });
    assert.equal(wrongReader.isError, true);
    assert.match(wrongReader.content[0].text, /needs (macOS|Windows)/);

    const missingCase = await client.callTool({ name: "run_test_case", arguments: { case_file: "cases/missing.json" } });
    assert.equal(missingCase.isError, true);

    const runs = await client.callTool({ name: "list_runs", arguments: {} });
    const listedRuns = JSON.parse(runs.content[0].text);
    assert.equal(listedRuns.runs[0].evidence[0], report);

    if (!["darwin", "win32"].includes(process.platform)) {
      const order = await client.callTool({ name: "reading_order", arguments: { url: "https://example.com" } });
      assert.equal(order.isError, true);
    }
  } finally {
    await close();
    await rm(root, { recursive: true, force: true });
  }
});
