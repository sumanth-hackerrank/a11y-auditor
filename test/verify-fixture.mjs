import assert from "node:assert/strict";
import { createAuditSession, runAudit } from "../src/audit.mjs";
import { writeHtmlReport } from "../src/reporting.mjs";
import { writeViolations } from "../src/violations.mjs";

const browserOnly = process.argv.includes("--browser-only");
const variants = [
  { name: "healthy", fault: null, code: 0, results: browserOnly ? ["pass", "blocked", "blocked"] : ["pass", "pass", "pass"] },
  { name: "focus", fault: "focus", code: 1, results: browserOnly ? ["fail", "blocked", "blocked"] : ["fail", "pass", "pass"] },
  ...(!browserOnly ? [
    { name: "control", fault: "control", code: 1, results: ["pass", "fail", "pass"] },
    { name: "status", fault: "status", code: 1, results: ["pass", "pass", "fail"] },
  ] : []),
];

const session = createAuditSession({ browserOnly });
const errors = [];
const entries = [];
const prefix = browserOnly ? "browser" : "native";
try {
  for (const variant of variants) {
    try {
      const { code, report, reportPath } = await runAudit({
        "browser-only": browserOnly, fault: variant.fault, report: `results/${prefix}-${variant.name}.json`,
      }, session);
      entries.push({ run: report, source: reportPath });
      assert.equal(code, variant.code, `${variant.name}: unexpected runner exit`);
      assert.deepEqual(report.checkpoints.map(({ result }) => result), variant.results, variant.name);
      if (variant.fault) assert.ok(report.navigation.some(({ screenshot }) => screenshot), `${variant.name}: missing failure screenshot`);
    } catch (error) {
      errors.push(error);
    }
  }
} finally {
  await session.close().catch((error) => errors.push(error));
}
const workbook = await writeViolations(`results/${prefix}-verification-violations.xlsx`, entries);
await writeHtmlReport(`results/${prefix}-verification.html`, entries, "Checkpoint verification", { workbook });
assert.equal(errors.length, 0, errors.map(({ message }) => message).join("\n"));
