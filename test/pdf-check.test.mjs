import assert from "node:assert/strict";
import { test } from "node:test";
import { readVerapdf } from "../src/pdf-check.mjs";

test("veraPDF reports are read whatever their version's shape", () => {
  const recent = { report: { jobs: [{ validationResult: [{ compliant: false, details: { failedRules: 3, ruleSummaries: [{ status: "FAILED", clause: "7.1", description: "Content is not tagged" }, { status: "PASSED", clause: "7.2" }] } }] }] } };
  assert.deepEqual(readVerapdf(recent), { compliant: false, failedRules: 3, clauses: ["7.1 Content is not tagged"] });
  const older = JSON.stringify({ report: { jobs: [{ validationResult: { compliant: true, details: { failedRules: 0 } } }] } });
  assert.deepEqual(readVerapdf(older), { compliant: true, failedRules: 0, clauses: [] });
  assert.equal(readVerapdf({}).compliant, null, "no result found");
});
