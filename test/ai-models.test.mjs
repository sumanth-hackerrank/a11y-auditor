import assert from "node:assert/strict";
import { chmod, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { MockLanguageModelV3 } from "ai/test";
import { extractJson, generateJson, resolveAi } from "../src/ai-models.mjs";
import { judgeSpeechBatch } from "../src/ai-recipes.mjs";
import { judgeWithAi } from "../src/aria-at.mjs";
import { z } from "zod";

const exists = async () => true;

test("each provider needs its own key, and the AI checks stay off until a provider is chosen", async () => {
  assert.match((await resolveAi({}, { exists })).reason, /No AI provider/);
  assert.match((await resolveAi({ A11Y_AI_PROVIDER: "gemini" }, { exists })).reason, /GEMINI_API_KEY or GOOGLE_API_KEY/);
  const groq = await resolveAi({ A11Y_AI_PROVIDER: "groq", GROQ_API_KEY: "k" }, { exists });
  assert.equal(groq.label, "Groq llama-3.3-70b-versatile");
  assert.equal(groq.model.modelId, "llama-3.3-70b-versatile");
  assert.match((await resolveAi({ A11Y_AI_PROVIDER: "github" }, { exists })).reason, /Unknown AI provider/, "GitHub Models was retired in July 2026");
  assert.equal((await resolveAi({ A11Y_AI_PROVIDER: "gemini", GEMINI_API_KEY: "k", A11Y_AI_MODEL: "gemini-2.0-flash" }, { exists })).label, "Google Gemini gemini-2.0-flash");
  assert.ok((await resolveAi({ A11Y_AI_PROVIDER: "ollama" }, { exists })).model, "Ollama needs no key");
  assert.equal((await resolveAi({ A11Y_JUDGE_MODEL: "openai/gpt-5", AI_GATEWAY_API_KEY: "k" }, { exists })).model, "openai/gpt-5", "Older gateway setups still work");
  assert.match((await resolveAi({ A11Y_AI_PROVIDER: "nope" }, { exists })).reason, /Unknown AI provider/);
  assert.match((await resolveAi({ A11Y_AI_PROVIDER: "cli:claude" }, { exists: async () => false })).reason, /not installed/);
  const cli = await resolveAi({ A11Y_AI_PROVIDER: "cli:codex", A11Y_AI_MODEL: "o4-mini" }, { exists });
  assert.deepEqual([cli.model.command, cli.model.args], ["codex", ["exec", "--skip-git-repo-check", "-m", "o4-mini", "-"]]);
});

test("a JSON answer is found inside prose or a code block", () => {
  assert.deepEqual(extractJson('Sure!\n```json\n{"a": "x}", "b": {"c": 1}}\n```\nDone.'), { a: "x}", b: { c: 1 } });
  assert.throws(() => extractJson("no json here"), /no JSON/);
});

test("a command line tool reads the prompt on standard input, and its answer is validated", async () => {
  const folder = await mkdtemp(join(tmpdir(), "ai-cli-"));
  const tool = join(folder, "fake-ai");
  await writeFile(tool, `#!/usr/bin/env node
let input = "";
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  if (process.argv.includes("--version")) return console.log("1.0");
  const asked = input.includes("JSON Schema") && input.includes("tick box");
  console.log("Here is the answer:\\n" + JSON.stringify({ results: [{ item: 0, verdicts: [{ index: 0, conveyed: asked, reason: "Said tick box." }] }] }));
});
`);
  await chmod(tool, 0o755);
  try {
    const ai = await resolveAi({ A11Y_AI_PROVIDER: "cli:claude", A11Y_AI_CLI: tool });
    assert.equal(ai.label, "Claude Code CLI");
    const [verdicts] = await judgeSpeechBatch({ model: ai.model, screenReader: "voiceover", items: [{ speech: ["Lettuce, tick box"], assertions: ["Role 'checkbox' is conveyed"] }] });
    assert.deepEqual(verdicts, [{ conveyed: true, reason: "Said tick box." }]);
    await assert.rejects(generateJson({ model: ai.model, system: "s", prompt: "p", schema: z.strictObject({ other: z.string() }) }), /other|Invalid|expected/i);
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});

test("a batch answer is matched to its items in order, and a missing item gets no verdict", async () => {
  const model = new MockLanguageModelV3({
    doGenerate: async () => ({
      content: [{ type: "text", text: JSON.stringify({ results: [{ item: 1, verdicts: [{ index: 0, conveyed: false, reason: "No name." }] }] }) }],
      finishReason: { unified: "stop" }, usage: { inputTokens: { total: 1 }, outputTokens: { total: 1 } }, warnings: [],
    }),
  });
  const results = await judgeSpeechBatch({ model, screenReader: "nvda", items: [{ speech: ["a"], assertions: ["x"] }, { speech: ["b"], assertions: ["y"] }] });
  assert.deepEqual(results.map((list) => list.map(({ conveyed }) => conveyed)), [[null], [false]]);
});

test("the accuracy run fills in AI verdicts per assertion, and leaves rows without speech alone", async () => {
  const model = new MockLanguageModelV3({
    doGenerate: async () => ({
      content: [{ type: "text", text: JSON.stringify({ results: [{ item: 0, verdicts: [{ index: 0, conveyed: true, reason: "ok" }, { index: 1, conveyed: false, reason: "missing" }] }] }) }],
      finishReason: { unified: "stop" }, usage: { inputTokens: { total: 1 }, outputTokens: { total: 1 } }, warnings: [],
    }),
  });
  const rows = [
    { captured: ["Lettuce, check box"], assertions: [{ text: "a", scored: true, fromAi: null }, { text: "b", scored: true, fromAi: null }] },
    { captured: [], assertions: [{ text: "c", scored: true, fromAi: null }] },
  ];
  assert.equal(await judgeWithAi(rows, { model, minIntervalMs: 0 }, "nvda"), 0);
  assert.deepEqual(rows.flatMap((row) => row.assertions.map(({ fromAi }) => fromAi)), [true, false, null]);
});
