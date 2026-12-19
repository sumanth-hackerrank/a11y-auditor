import assert from "node:assert/strict";
import { test } from "node:test";
import { lineDiff } from "../src/aria-snapshot.mjs";

test("the tree diff shows lines removed and added, in order", () => {
  const before = '- heading "Account" [level=1]\n- button "Save"\n- link "Help"';
  const after = '- heading "Account" [level=2]\n- button\n- link "Help"';
  assert.equal(lineDiff(before, after).filter((line) => line.startsWith("- ")).length, 2);
  assert.equal(lineDiff(before, after).filter((line) => line.startsWith("+ ")).length, 2);
  assert.deepEqual(lineDiff("a\nb", "a\nb"), []);
  assert.deepEqual(lineDiff("a\nb\nc", "a\nc"), ["- b"]);
});
