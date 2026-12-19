import { mkdir } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { checkpoints, containsPhrase, matchesControlSpeech, planSchema, summarize } from "./checkpoints.mjs";
import { readJson, supportedUrl, writeJson } from "./files.mjs";
import { createReader } from "./screen-readers.mjs";
import { writeHtmlReport } from "./reporting.mjs";
import { writeViolations } from "./violations.mjs";

const fixture = new URL("../fixtures/candidates.html", import.meta.url);
const defaultCase = new URL("../cases/candidates.json", import.meta.url);
const timeoutMs = 5000;

async function observe(read, matches, timeout = timeoutMs) {
  const deadline = Date.now() + timeout;
  let actual = await read();
  while (!matches(actual) && Date.now() < deadline) {
    await delay(125);
    actual = await read();
  }
  return { actual, matches: matches(actual) };
}

async function focusedElement(page, selector) {
  return page.evaluate((selector) => {
    const active = document.activeElement;
    return {
      matches: Boolean(active?.matches(selector)),
      element: active ? { tag: active.localName, id: active.id || null } : null,
    };
  }, selector);
}

async function watchFocus(page) {
  return page.evaluateHandle(() => {
    const initial = document.activeElement;
    const changes = [];
    const listen = (event) => changes.push(event.target.id || event.target.localName);
    document.addEventListener("focusin", listen);
    return {
      finish: () => ({ stayed: initial === document.activeElement && changes.length === 0, changes }),
      stop: () => document.removeEventListener("focusin", listen),
    };
  });
}

async function verifyCapture(context, reader) {
  const page = await context.newPage();
  try {
    await page.setContent('<!doctype html><html lang="en"><title>Speech check</title><button id="probe">Speech capture probe</button></html>');
    await page.bringToFront();
    await reader.clearSpokenPhraseLog();
    await reader.press(page, "Tab", true);
    const probe = await observe(
      () => reader.spokenPhraseLog(),
      (phrases) => containsPhrase(phrases, "Speech capture probe"),
    );
    const focus = await focusedElement(page, "#probe");
    if (!probe.matches || !focus.matches) {
      throw new Error(`Screen reader probe did not capture speech with keyboard focus. Focus: ${JSON.stringify(focus.element)}. Speech: ${JSON.stringify(probe.actual)}`);
    }
  } finally {
    await page.close();
  }
}

async function runStep(page, reader, step, index, checks) {
  const record = (type, result, evidence) => {
    const selector = type === "status" ? step.status.selector : step.focus;
    checks.push({ id: checkpoints[type].id, step: index + 1, key: step.key, result, selector, ...evidence });
  };
  const needsSpeech = Boolean(step.control || step.status);
  const statusLocator = step.status ? page.locator(step.status.selector) : null;
  const previousStatus = statusLocator ? await statusLocator.allTextContents() : [];
  const focusWatch = step.status ? await watchFocus(page) : null;
  const statusMatches = step.status ? (texts) => containsPhrase(texts, step.status.message) : null;
  let expectedFocusReached = true;
  try {
    if (reader) {
      if (needsSpeech) await reader.clearSpokenPhraseLog();
      await reader.press(page, step.key, needsSpeech);
    } else {
      await page.keyboard.press(step.key);
    }

    if (step.focus) {
      const focus = await observe(() => focusedElement(page, step.focus), (value) => value.matches, 1500);
      expectedFocusReached = focus.matches;
      record("focus", focus.matches ? "pass" : "fail", { expected: step.focus, actual: focus.actual.element });
    }

    if (step.control) {
      if (reader && expectedFocusReached) {
        const speech = await observe(
          () => reader.spokenPhraseLog(),
          (phrases) => matchesControlSpeech(phrases, step.control),
        );
        record("control", speech.matches ? "pass" : "fail", { expected: step.control, announcements: speech.actual });
      } else {
        record("control", "blocked", {
          reason: expectedFocusReached ? "Requires a real screen reader." : "Keyboard focus missed the intended control.",
        });
      }
    }

    if (step.status) {
      const [message, speech] = await Promise.all([
        observe(() => statusLocator.allTextContents(), statusMatches),
        reader ? observe(() => reader.spokenPhraseLog(), statusMatches, 8000) : null,
      ]);
      const appeared = message.matches && !statusMatches(previousStatus) && await statusLocator.isVisible();
      const focus = await focusWatch.evaluate((watch) => watch.finish());
      const result = !appeared || !focus.stayed ? "fail" : speech ? (speech.matches ? "pass" : "fail") : "blocked";
      record("status", result, {
        expected: step.status.message,
        messageAppeared: appeared,
        messageText: message.actual,
        focusStayed: focus.stayed,
        focusChanges: focus.changes,
        announcements: speech?.actual ?? [],
        ...(!reader && { reason: "Browser evidence only. The announcement requires a real screen reader." }),
      });
    }
  } finally {
    if (focusWatch) {
      await focusWatch.evaluate((watch) => watch.stop());
      await focusWatch.dispose();
    }
  }
}

function errorMessage(error) {
  const cause = error?.cause instanceof Error ? ` (${errorMessage(error.cause)})` : "";
  return `${error?.message ?? String(error)}${cause}`;
}

async function focusLabel(page) {
  const { element } = await focusedElement(page, "*");
  return element?.id ? `${element.tag}#${element.id}` : element?.tag ?? null;
}

async function recordStep(page, reader, step, index, report, reportPath) {
  const entry = { number: index + 1, key: step.key, startedAt: new Date().toISOString(), before: null, after: null };
  const started = Date.now();
  report.navigation.push(entry);
  try {
    entry.before = await focusLabel(page);
    await runStep(page, reader, step, index, report.checks);
    entry.after = await focusLabel(page);
    const checks = report.checks.filter((check) => check.step === entry.number);
    entry.result = checks.some((check) => check.result === "fail") ? "fail"
      : checks.some((check) => check.result === "blocked") ? "blocked" : "pass";
    for (const check of checks.filter(({ result, selector }) => result === "fail" && selector)) {
      try {
        const target = page.locator(check.selector);
        if (await target.count() === 1) {
          check.sourceCode = await target.evaluate((element) => {
            const attributes = ["id", "class", "role", "type", "tabindex", "disabled", "checked", "aria-label", "aria-labelledby", "aria-describedby", "aria-live", "aria-expanded", "aria-checked", "aria-selected", "aria-valuenow"];
            const clone = element.cloneNode(false);
            for (const attr of [...clone.attributes]) {
              if (!attributes.includes(attr.name)) clone.removeAttribute(attr.name);
            }
            return clone.outerHTML.slice(0, 1200);
          }, undefined, { timeout: 1500 });
        }
      } catch {
        // The element can disappear while capturing evidence.
      }
    }
  } catch (error) {
    entry.result = "runner-error";
    entry.error = errorMessage(error);
    throw error;
  } finally {
    entry.durationMs = Date.now() - started;
    if (["fail", "runner-error"].includes(entry.result)) {
      const folder = `${basename(reportPath, ".json")}-screenshots`;
      const file = `step-${entry.number}.png`;
      try {
        await mkdir(join(dirname(reportPath), folder), { recursive: true });
        await page.screenshot({ path: join(dirname(reportPath), folder, file), timeout: 5000 });
        entry.screenshot = `${folder}/${file}`;
      } catch (error) {
        entry.screenshotError = errorMessage(error);
      }
    }
  }
}

export function createAuditSession({ browserOnly = false, macDriver = "applescript" } = {}) {
  let browser;
  let reader;
  let opening;
  async function start() {
    if (!browserOnly) reader = await createReader(process.platform, macDriver);
    browser = await chromium.launch({ headless: browserOnly });
    if (reader) {
      await reader.start();
      const probe = await browser.newContext({ locale: "en-US" });
      try {
        await verifyCapture(probe, reader);
      } finally {
        await probe.close();
      }
    }
    return { browser, reader };
  }
  return {
    open() {
      opening ??= start();
      return opening;
    },
    async close() {
      try {
        await reader?.stop();
      } finally {
        await browser?.close();
      }
    },
  };
}

export async function runAudit(values, sharedSession) {
  const plan = planSchema.parse(await readJson(values.case ?? defaultCase));
  const url = values.url ? supportedUrl(values.url) : new URL(fixture);
  const macDriver = values["mac-driver"] ?? "applescript";
  if (!["applescript", "guidepup"].includes(macDriver)) {
    throw new Error("--mac-driver must be applescript or guidepup.");
  }
  if (values.fault) {
    if (values.url || !["focus", "control", "status"].includes(values.fault)) {
      throw new Error("--fault supports focus, control, or status on the bundled fixture.");
    }
    url.searchParams.set("fault", values.fault);
  }

  const browserOnly = values["browser-only"] ?? false;
  const readerName = browserOnly ? "browser-only" : { darwin: "voiceover", win32: "nvda" }[process.platform];
  const reportPath = resolve(values.report ?? `results/${readerName ?? "unsupported"}.json`);
  const htmlPath = resolve(values.html ?? `${reportPath.replace(/\.json$/i, "")}.html`);
  const workbookPath = resolve(values.xlsx ?? `${reportPath.replace(/\.json$/i, "")}-violations.xlsx`);
  if (new Set([reportPath, htmlPath, workbookPath]).size !== 3) throw new Error("Choose different paths for JSON, HTML, and Excel.");
  const artifactBase = values["artifact-base-url"] ? supportedUrl(values["artifact-base-url"]) : null;
  if (artifactBase && (!artifactBase.pathname.endsWith("/") || artifactBase.search || artifactBase.hash)) {
    throw new Error("--artifact-base-url must be a directory URL with a trailing slash and no query or fragment.");
  }
  const report = {
    schemaVersion: 1,
    startedAt: new Date().toISOString(),
    case: plan.name,
    role: values.role ?? "demo",
    tags: plan.tags ?? [],
    impact: plan.impact ?? {},
    target: values.url ? url.origin + url.pathname : "bundled fixture",
    shareUrl: values["share-url"] ? supportedUrl(values["share-url"]).href : undefined,
    artifactBaseUrl: artifactBase?.href,
    screenReader: readerName ?? null,
    fault: values.fault ?? null,
    checks: [],
    navigation: [],
    errors: [],
  };

  const session = sharedSession ?? createAuditSession({ browserOnly, macDriver });
  let context;
  try {
    const { browser, reader } = await session.open();
    if (reader) report.driver = reader.driver;
    report.browser = `Chromium ${browser.version()}`;
    context = await browser.newContext({ locale: "en-US", storageState: values["storage-state"] });
    const page = await context.newPage();
    const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 15000 });
    if (response && response.status() >= 400) throw new Error(`Target returned HTTP ${response.status()}.`);
    if (values.ready) await page.locator(values.ready).waitFor({ state: "visible", timeout: 10000 });
    await page.bringToFront();
    for (const [index, step] of plan.steps.entries()) {
      await recordStep(page, reader, step, index, report, reportPath);
    }
  } catch (error) {
    report.errors.push(errorMessage(error));
  } finally {
    await context?.close().catch((error) => report.errors.push(errorMessage(error)));
    if (!sharedSession) await session.close().catch((error) => report.errors.push(errorMessage(error)));
  }
  if (report.errors.length > 0) {
    for (const [index, step] of plan.steps.entries()) {
      for (const [type, { id }] of Object.entries(checkpoints)) {
        const alreadyRecorded = report.checks.some((check) => check.id === id && check.step === index + 1);
        if (step[type] && !alreadyRecorded) {
          report.checks.push({ id, step: index + 1, key: step.key, result: "blocked", reason: "Runner stopped before this check." });
        }
      }
    }
  }
  report.checkpoints = summarize(report.checks);
  report.result = report.errors.length ? "runner-error"
    : report.checkpoints.some(({ result }) => result === "fail") ? "fail"
    : browserOnly ? "browser-only"
    : report.checkpoints.some(({ result }) => result === "blocked") ? "blocked"
    : "pass";

  report.finishedAt = new Date().toISOString();
  await writeJson(reportPath, report);
  const entries = [{ run: report, source: reportPath }];
  await writeViolations(workbookPath, entries);
  await writeHtmlReport(htmlPath, entries, "Accessibility audit", { workbook: workbookPath });
  console.log(`${report.result}: ${htmlPath}`);
  console.log(`JSON evidence: ${reportPath}`);
  console.log(`Excel violations: ${workbookPath}`);
  for (const { id, title, result } of report.checkpoints) console.log(`  ${id} ${title}: ${result}`);
  for (const error of report.errors) console.error(error);
  const code = { pass: 0, "browser-only": 0, fail: 1, blocked: 2, "runner-error": 2 }[report.result];
  return { code, report, reportPath };
}

if (import.meta.main) {
  try {
    const { values } = parseArgs({ options: Object.fromEntries([
      ...["case", "url", "role", "ready", "storage-state", "mac-driver", "fault", "report", "html", "xlsx", "share-url", "artifact-base-url"].map((key) => [key, { type: "string" }]),
      ["browser-only", { type: "boolean" }],
    ]) });
    process.exitCode = (await runAudit(values)).code;
  } catch (error) {
    console.error(errorMessage(error));
    process.exitCode = 2;
  }
}
