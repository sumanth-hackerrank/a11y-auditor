import assert from "node:assert/strict";
import { test } from "node:test";
import { observe } from "../src/audit.mjs";

// A fake clock: each wait moves time on instead of sleeping.
function clock() {
  let time = 0;
  return { now: () => time, wait: async (ms) => { time += ms; } };
}

test("listening stops once speech has started and gone quiet, instead of waiting out the timeout", async () => {
  const { now, wait } = clock();
  const log = [[], [], ["Menu, button"], ["Menu, button"], ["Menu, button"]];
  let reads = 0;
  const result = await observe(() => log[Math.min(reads++, log.length - 1)], (phrases) => phrases.includes("Save, button"), 6000, { quietMs: 1500, now, wait });
  assert.equal(result.matches, false);
  assert.equal(result.settledEarly, true);
  assert.ok(now() < 2500, `stopped after ${now()} ms, not 6000`);
});

test("silence before any speech does not end listening early, and a match ends it at once", async () => {
  const { now, wait } = clock();
  const silent = await observe(() => [], () => false, 3000, { quietMs: 500, now, wait });
  assert.equal(silent.settledEarly, false);
  assert.ok(now() >= 3000);
  const second = clock();
  let reads = 0;
  const heard = await observe(() => (reads++ > 1 ? ["Save, button"] : []), (phrases) => phrases.includes("Save, button"), 6000, { quietMs: 500, now: second.now, wait: second.wait });
  assert.equal(heard.matches, true);
  assert.ok(second.now() <= 250);
});
