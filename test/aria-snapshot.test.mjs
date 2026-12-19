import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkAriaSnapshot, lineDiff } from "../src/aria-snapshot.mjs";

test("the tree diff shows lines removed and added, in order", () => {
  const before = '- heading "Account" [level=1]\n- button "Save"\n- link "Help"';
  const after = '- heading "Account" [level=2]\n- button\n- link "Help"';
  assert.equal(lineDiff(before, after).filter((line) => line.startsWith("- ")).length, 2);
  assert.equal(lineDiff(before, after).filter((line) => line.startsWith("+ ")).length, 2);
  assert.deepEqual(lineDiff("a\nb", "a\nb"), []);
  assert.deepEqual(lineDiff("a\nb\nc", "a\nc"), ["- b"]);
});

test("a saved tree checked out with Windows line endings still matches", async () => {
  const tree = '- main:\n  - heading "Account" [level=1]\n  - button "Save"';
  const page = { locator: () => ({ ariaSnapshot: async () => tree }) };
  const file = join(await mkdtemp(join(tmpdir(), "aria-")), "page.yml");
  await writeFile(file, `${tree.replace(/\n/g, "\r\n")}\r\n`);
  assert.deepEqual((await checkAriaSnapshot(page, file)).changes, []);
});
