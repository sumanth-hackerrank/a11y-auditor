// The report must itself be accessible, because people share it with anyone. Opens reports made by the
// earlier verification steps and fails on any axe-core violation or a keyboard problem the auditor finds.
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import axe from "axe-core";
import { chromium } from "playwright";
import { keyboardPass } from "../src/keyboard.mjs";

const reports = ["results/sequence-control.html", "results/browser-verification.html", "results/discovery-fixture.html", "results/video-browser-all.html"];
const browser = await chromium.launch();
const problems = [];
try {
  for (const report of reports) {
    try {
      await access(report);
    } catch {
      problems.push(`${report} was not made by the earlier steps.`);
      continue;
    }
    for (const scheme of ["light", "dark"]) {
      const page = await browser.newPage({ colorScheme: scheme, viewport: { width: 1280, height: 900 } });
      await page.goto(pathToFileURL(resolve(report)).href);
      await page.evaluate(axe.source);
      const { violations } = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
      for (const violation of violations) problems.push(`${report} (${scheme}): ${violation.id} on ${violation.nodes.length} elements, first ${violation.nodes[0]?.target.join(" ")}`);
      if (scheme === "light") {
        const pass = await keyboardPass(page, { limit: 300 });
        for (const finding of pass.findings.filter((item) => ["kb-trap", "kb-focus-hidden", "kb-no-indicator", "kb-focus-order"].includes(item.rule) && item.result !== "needs-review")) {
          problems.push(`${report}: ${finding.rule}: ${finding.summary}`);
        }
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
assert.deepEqual(problems, [], `The report has accessibility problems:\n${problems.join("\n")}`);
console.log(`Checked ${reports.length} reports in light and dark mode: no axe-core violations and no keyboard problems.`);
