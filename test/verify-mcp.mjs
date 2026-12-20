// End-to-end check of the MCP server as an assistant uses it: start it with the CLI over stdio,
// audit the bundled page with its planted bug, read the findings back, and run a test case.
// With --native it also runs the test case with this computer's screen reader (VoiceOver or NVDA).
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { serveFolder } from "../src/aria-at.mjs";

const native = process.argv.includes("--native");
const root = await mkdtemp(join(process.cwd(), ".mcp-test-"));
const server = await serveFolder(fileURLToPath(new URL("../fixtures/", import.meta.url)));
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [fileURLToPath(new URL("../src/cli.mjs", import.meta.url)), "mcp"],
  env: { ...process.env, A11Y_MCP_RESULTS: root, A11Y_MCP_ALLOW_LOCAL: "1", A11Y_MCP_TIMEOUT_MS: "900000" },
  stderr: "inherit",
});
const client = new Client({ name: "verify-mcp", version: "1.0.0" });
const call = async (name, args) => {
  const result = await client.callTool({ name, arguments: args }, undefined, { timeout: 900_000 });
  const body = result.content[0].text;
  assert.notEqual(result.isError, true, `${name} failed: ${body}`);
  return JSON.parse(body);
};

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.equal(tools.length, 7);

  const page = await call("audit_page", { url: new URL("candidates.html?fault=axe", server.url).href, max_tabs: 40 });
  assert.equal(page.exitCode, 1, "the planted unnamed button makes the scan fail");
  assert.ok(page.counts.fail >= 1);
  assert.ok(page.topFindings.some(({ id }) => id === "button-name"), "the unnamed button is among the top findings");
  const listed = await call("list_findings", { report: page.evidence, results: ["fail"] });
  const button = listed.findings.find(({ id }) => id === "button-name");
  assert.match(button.selector, /unnamed-action/);
  assert.ok(button.fix?.after, "the finding comes with a suggested fix");
  const why = await call("explain_rule", { rule: "button-name" });
  assert.equal(why.checkpoint, "4.1.2.a");

  const clean = await call("run_test_case", { case_file: "cases/candidates.json", reader: "browser-only", url: new URL("candidates.html", server.url).href });
  assert.equal(clean.exitCode, 0, `the bundled case passes browser-only: ${clean.log}`);
  const broken = await call("run_test_case", { case_file: "cases/candidates.json", reader: "browser-only", url: new URL("candidates.html?fault=focus", server.url).href });
  assert.equal(broken.exitCode, 1, `focus moved away from the step's target, so the case fails: ${broken.log}`);

  const virtual = await call("run_test_case", { case_file: "cases/candidates.json", reader: "virtual", url: new URL("candidates.html", server.url).href });
  assert.notEqual(virtual.exitCode, 2, `the virtual reader run finishes: ${virtual.log}`);

  if (native) {
    const reader = { darwin: "voiceover", win32: "nvda" }[process.platform];
    assert.ok(reader, "--native needs macOS or Windows");
    const heard = await call("run_test_case", { case_file: "cases/candidates.json", reader, url: new URL("candidates.html", server.url).href });
    assert.notEqual(heard.exitCode, 2, `the ${reader} run finishes: ${heard.log}`);
    console.log(`${reader} through MCP: ${heard.pages.map(({ result }) => result).join(", ")}`);
  }

  const runs = await call("list_runs", {});
  assert.ok(runs.runs.length >= (native ? 5 : 4));
  console.log(`Verified the MCP server: ${tools.length} tools, a page audit that found the planted bug, findings with a fix, and test cases that pass and fail as they should${native ? ", and a native screen reader run" : ""}.`);
} finally {
  await client.close().catch(() => {});
  await server.close();
  await rm(root, { recursive: true, force: true });
}
