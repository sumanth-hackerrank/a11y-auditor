import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readJson } from "../src/files.mjs";

const output = "results/discovery-fixture.json";
const child = spawnSync(process.execPath, ["src/discover.mjs", "--fixture-fault", "--report", output], { stdio: "inherit" });
if (child.error) throw child.error;
assert.equal(child.status, 1, "The seeded violation should exit with a failed scan");
const [run] = await readJson(output);
const finding = run.checks.find(({ id, result }) => id === "button-name" && result === "fail");
assert.ok(finding);
assert.match(finding.selector, /unnamed-action/);
assert.match(finding.rule.url, /dequeuniversity\.com/);
const step = run.navigation.find(({ number }) => number === finding.step);
assert.ok(step?.screenshot);
await access(join(dirname(output), step.screenshot));
console.log("Verified discovery, its real Deque link, and screenshot evidence for the seeded unnamed button.");
