import { mkdir } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import axe from "axe-core";
import { chromium } from "playwright";
import { supportedUrl, writeJson } from "./files.mjs";
import { writeHtmlReport } from "./reporting.mjs";
import { writeViolations } from "./violations.mjs";

async function scanPage(page, run, output) {
  await page.evaluate(axe.source);
  const results = await page.evaluate(() => window.axe.run(document, {
    resultTypes: ["violations", "incomplete", "passes", "inapplicable"],
  }));
  run.coverage = `Axe-core ${results.testEngine.version} found ${results.violations.length} failing rules and ${results.incomplete.length} rules requiring review in this state. The navigation trace shows browser keyboard focus and accessible labels. Real screen reader announcements require a separate native run.`;
  run.review = results.incomplete.map(({ id, help, helpUrl, nodes }) => ({
    id, help, helpUrl, count: nodes.length,
    targets: nodes.map(({ target, any, all, none }) => ({ target, reasons: [...any, ...all, ...none].map(({ message }) => message) })),
  }));
  for (const finding of results.violations) {
    const { id, description, help, helpUrl, impact, tags } = finding;
    for (const node of finding.nodes) {
      const number = run.navigation.length + 1;
      const png = `step-${number}.png`;
      const folder = `${basename(output, ".json")}-screenshots`;
      const selector = JSON.stringify(node.target);
      const evidence = { number, key: `Scan ${id}`, startedAt: new Date().toISOString(), result: "fail", durationMs: 0 };
      try {
        const screenshot = join(dirname(output), folder, png);
        await mkdir(dirname(screenshot), { recursive: true });
        const locator = node.target.length === 1 && typeof node.target[0] === "string" ? page.locator(node.target[0]).first() : null;
        if (locator && await locator.count()) {
          await locator.scrollIntoViewIfNeeded({ timeout: 2500 }).catch(() => {});
        }
        await page.screenshot({ path: screenshot, timeout: 5000 });
        evidence.screenshot = `${folder}/${png}`;
      } catch (error) {
        evidence.screenshotError = error.message;
      }
      run.navigation.push(evidence);
      const severity = node.impact ?? impact;
      run.checks.push({
        id, step: number, result: "fail", key: evidence.key, foundBy: "axe-core", selector,
        issueType: tags.includes("best-practice") ? "Best Practice" : "Violation",
        summary: node.failureSummary ?? help, sourceCode: node.html?.slice(0, 1500),
        rule: { id, description, help, url: helpUrl, tags, severity: severity ? severity[0].toUpperCase() + severity.slice(1) : null },
      });
    }
  }
  run.checkpoints = results.violations.map(({ id, help, nodes }) =>
    ({ id, title: help, checks: nodes.length, result: "fail" }));
}

async function trace(page, run, limit, button) {
  const target = button ? page.getByRole("button", { name: button, exact: true }) : null;
  const visited = new Set();
  for (let index = 0; index < limit; index++) {
    const startedAt = new Date();
    await page.keyboard.press("Tab");
    const active = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const path = [];
      for (let node = el; node?.parentElement; node = node.parentElement) {
        path.unshift(Array.prototype.indexOf.call(node.parentElement.children, node));
      }
      return { id: el.id || null, tag: el.localName, path: path.join(".") };
    });
    if (!active || visited.has(active.path)) break;
    visited.add(active.path);
    const snapshot = await page.locator(":focus").first().ariaSnapshot({ timeout: 1000 }).catch(() => "");
    const number = run.navigation.length + 1;
    run.navigation.push({
      number, key: "Tab", result: "observed", startedAt: startedAt.toISOString(),
      after: `${active.tag}${active.id ? `#${active.id}` : ""}`, durationMs: Date.now() - startedAt.valueOf(),
    });
    run.checks.push({
      id: "keyboard-trace", step: number, result: "observed", key: "Tab",
      accessibleSnapshot: snapshot.split("\n").slice(0, 4).join("\n"),
    });
    if (target && await target.and(page.locator(":focus")).count()) {
      await page.keyboard.press("Enter");
      run.navigation.push({ number: number + 1, key: `Enter on ${button}`, result: "observed", durationMs: 0 });
      return true;
    }
  }
  return !target;
}

function runRecord(name, target, browser) {
  return {
    schemaVersion: 1, startedAt: new Date().toISOString(), case: name, screenReader: "browser-only",
    role: "signed out", target, browser: `Chromium ${browser.version()}`, checks: [], navigation: [], checkpoints: [], errors: [],
  };
}

async function main() {
  const { values } = parseArgs({ options: {
    url: { type: "string" }, button: { type: "string" }, ready: { type: "string" }, "landing-ready": { type: "string" }, report: { type: "string" },
    "fixture-fault": { type: "boolean" }, headed: { type: "boolean" },
  } });
  if (!values.url && !values["fixture-fault"]) throw new Error("Pass --url or --fixture-fault.");
  const url = values.url ? supportedUrl(values.url) : new URL("../fixtures/candidates.html?fault=axe", import.meta.url);
  const target = values.url ? url.origin + url.pathname : "bundled fixture";
  const output = resolve(values.report ?? "results/discovery.json");
  const prefix = output.replace(/\.json$/i, "");
  const entries = [];
  const browser = await chromium.launch({ headless: !values.headed });
  try {
    for (const state of ["Landing page", ...(values.button ? [`After activating ${values.button}`] : [])]) {
      const source = `${prefix}-${entries.length + 1}.json`;
      const run = runRecord(state, target, browser);
      entries.push({ run, source });
      const page = await browser.newPage({ locale: "en-US" });
      try {
        const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 20000 });
        if (response && response.status() >= 400) {
          throw new Error(`The target returned HTTP ${response.status()}. The application state was unavailable to automation.`);
        }
        if (values["landing-ready"]) await page.locator(values["landing-ready"]).first().waitFor({ state: "visible", timeout: 15000 });
        if (state !== "Landing page") {
          if (!await trace(page, run, 30, values.button)) throw new Error(`The "${values.button}" button was not reached within the first 30 Tab presses.`);
          if (values.ready) await page.locator(values.ready).first().waitFor({ state: "visible", timeout: 10000 });
        }
        await scanPage(page, run, source);
        if (state === "Landing page") await trace(page, run, 30);
        run.result = run.checks.some(({ result }) => result === "fail") ? "fail" : "scan-complete";
      } catch (error) {
        run.result = "blocked";
        run.errors.push(error.message.replaceAll(url.href, target));
        run.coverage = "No results are claimed for the unavailable portion of this state. Authentication, model responses, and scripted application states outside this scan remain untested.";
      } finally {
        await page.close();
        run.finishedAt = new Date().toISOString();
        await writeJson(source, run);
      }
    }
  } finally {
    await browser.close();
  }
  const html = `${prefix}.html`;
  await writeJson(output, entries.map(({ run }) => run));
  const workbook = await writeViolations(`${prefix}-violations.xlsx`, entries);
  await writeHtmlReport(html, entries, "Signed-out accessibility discovery", { workbook });
  for (const { run } of entries) console.log(`${run.case}: ${run.result}${run.errors.length ? `. ${run.errors.join(" ")}` : ""}`);
  console.log(html);
  process.exitCode = entries.some(({ run }) => run.result === "blocked") ? 2
    : entries.some(({ run }) => run.result === "fail") ? 1 : 0;
}

main().catch((error) => { console.error(error.message); process.exitCode = 2; });
