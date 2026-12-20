import { createHash } from "node:crypto";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { grantPermissions, mediaArguments } from "./consent.mjs";
import { findPages } from "./crawl.mjs";
import { exploreOptions, judgmentModels, pageSite, requireTestSite, scanState } from "./discover.mjs";
import { addSiteFindings, siteFindings } from "./site-checks.mjs";
import { redactEvidence } from "./evidence.mjs";
import { readJson, targetUrl, writeJson } from "./files.mjs";
import { sessionForRole } from "./sign-in.mjs";
import { readThrough } from "./reading-order.mjs";
import { writeHtmlReport } from "./reporting.mjs";
import { writeViolations } from "./violations.mjs";
import { loadWaivers } from "./verdicts.mjs";

// One tree baseline file per page. Pages can differ only by query string, and /a/b and /a_b read the same
// once cleaned, so a short hash of the whole path and query keeps every name apart.
export function baselineName(address) {
  const readable = (address.pathname.replace(/^\/|\/$/g, "") || "home").replace(/[^\w.-]+/g, "_").slice(0, 80);
  return `${readable}-${createHash("sha256").update(address.pathname + address.search).digest("hex").slice(0, 8)}.yml`;
}

const workers = 3;

// Generated numbers in ids change on every load and must not look like a new problem.
const steady = (value) => String(value ?? "").replace(/\d{3,}/g, "#");
export const findingKey = (check) => [check.id, steady(check.selector), steady(check.state)].join("|");

// A header problem appears on every page, and a dialog problem after every button that opens it. Show each once.
export function mergeRepeated(runs) {
  const seen = new Map();
  for (const run of runs) {
    const repeated = new Set();
    run.checks = run.checks.filter((check) => {
      if (!check.rule) return true;
      // The shortest selector differs from page to page, so compare the position and the markup.
      const key = [check.id, check.place ?? steady(check.selector), steady(check.sourceCode), Boolean(check.state), check.result].join("|");
      const first = seen.get(key);
      if (!first) seen.set(key, { check, run });
      // Several buttons can open the same kind of dialog.
      else if (first.run === run && check.state && check.state !== first.check.state) {
        first.check.states = [...new Set([...first.check.states ?? [first.check.state], ...check.states ?? [check.state]])];
        if (check.change) first.check.change = check.change;
        repeated.add(check.step);
        return false;
      }
      else if (first.run !== run) {
        first.check.pages ??= [first.run.case];
        if (!first.check.pages.includes(run.case)) first.check.pages.push(run.case);
        repeated.add(check.step);
        return false;
      }
      return true;
    });
    run.navigation = run.navigation.filter(({ number }) => !repeated.has(number));
  }
  for (const run of runs) for (const check of run.checks) delete check.place;
}

// Describes how two recorded lists differ, in words a person can check.
export function describeChange(label, before, after) {
  if (!before || !after || before.join("\n") === after.join("\n")) return [];
  const count = (list) => list.reduce((totals, item) => totals.set(item, (totals.get(item) ?? 0) + 1), new Map());
  const [old, current] = [count(before), count(after)];
  const extra = (one, other) => [...one].filter(([item, total]) => total > (other.get(item) ?? 0)).map(([item]) => `"${item}"`);
  const [added, removed] = [extra(current, old), extra(old, current)];
  const brief = (list) => `${list.slice(0, 5).join(", ")}${list.length > 5 ? ` and ${list.length - 5} more` : ""}`;
  if (!added.length && !removed.length) {
    const at = before.findIndex((item, index) => item !== after[index]);
    return [`${label} has a different order. Position ${at + 1} was "${before[at]}" and is now "${after[at]}".`];
  }
  return [`${label} changed.${added.length ? ` Added: ${brief(added)}.` : ""}${removed.length ? ` Missing: ${brief(removed)}.` : ""}`];
}

const load = async (file) => {
  try {
    return await readJson(file);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
};

function wholeNumber(values, name, most) {
  const number = Number(values[name]);
  if (!Number.isInteger(number) || number < 1 || number > most) throw new Error(`--${name} must be 1–${most}.`);
  return number;
}

async function main() {
  const { values } = parseArgs({ options: {
    url: { type: "string" }, output: { type: "string", default: "results/auto" }, approve: { type: "boolean" },
    "max-pages": { type: "string", default: "20" }, "per-section": { type: "string", default: "3" },
    "look-only": { type: "boolean" }, "submit-empty-forms": { type: "boolean" }, voiceover: { type: "boolean" }, nvda: { type: "boolean" }, items: { type: "string", default: "200" },
    role: { type: "string" }, "storage-state": { type: "string" }, "sign-in": { type: "boolean" }, "landing-ready": { type: "string" }, "test-site": { type: "string" },
    "private-evidence": { type: "boolean" }, "masked-evidence": { type: "boolean" }, "keep-cookies": { type: "boolean" }, "deny-permissions": { type: "boolean" },
    waivers: { type: "string" },
    explore: { type: "string" }, "explore-seed": { type: "string" }, "aria-baselines": { type: "string" }, "update-aria-baselines": { type: "boolean" }, "ai-judgment": { type: "boolean" },
  } });
  const waivers = await loadWaivers(values.waivers ?? "a11y-waivers.json");
  const explore = exploreOptions(values);
  const aiJudgment = values["ai-judgment"] ? await judgmentModels() : null;
  const folder = resolve(values.output);
  const [observedFile, approvedFile] = [join(folder, "observed.json"), join(folder, "approved.json")];
  if (values.approve) {
    const observed = await load(observedFile);
    if (!observed) throw new Error("There is nothing to approve yet. Run the automatic mode with --url first.");
    await writeJson(approvedFile, { ...observed, approvedAt: new Date().toISOString() });
    console.log(`Approved the behavior of ${Object.keys(observed.pages).length} pages recorded on ${observed.at}. Later runs report what differs.`);
    return;
  }
  if (!values.url && process.env.BASE_URL) values.url = process.env.BASE_URL;
  if (!values.url) throw new Error("Pass --url (or set BASE_URL), or --approve to accept the behavior that was last recorded.");
  if (values.voiceover && process.platform !== "darwin") throw new Error("--voiceover needs a Mac.");
  if (values.nvda && process.platform !== "win32") throw new Error("--nvda needs Windows with NVDA installed.");
  const listen = values.voiceover || values.nvda;
  const readerName = values.nvda ? "NVDA" : "VoiceOver";
  const url = targetUrl(values.url);
  const [limit, perSection, items] = [wholeNumber(values, "max-pages", 200), wholeNumber(values, "per-section", 50), wholeNumber(values, "items", 2000)];
  if (values["sign-in"] && values["storage-state"]) throw new Error("Use --sign-in or --storage-state, not both.");
  if (values["sign-in"]) values["storage-state"] = await sessionForRole(values.role, { url: url.href });
  const session = values["storage-state"];
  if (session && (!values["landing-ready"] || !values.role)) throw new Error("--storage-state and --sign-in need --role and a --landing-ready selector that exists only when signed in.");
  const interact = !values["look-only"];
  if (interact) requireTestSite(session, values["test-site"], url.href);
  const restricted = Boolean(values["private-evidence"] || (session && !values["masked-evidence"]));
  const role = values.role ?? "signed out";
  // Restricted runs keep only a fingerprint of names and addresses, which is enough to notice a change.
  const kept = (text) => (restricted ? createHash("sha256").update(text).digest("hex").slice(0, 12) : text);
  const common = { session, ready: values["landing-ready"], role, restricted, keepCookies: values["keep-cookies"], denyPermissions: values["deny-permissions"] };

  const browser = await chromium.launch({ args: values["deny-permissions"] ? [] : mediaArguments("chromium") });
  let found;
  const runs = [];
  try {
    const context = await browser.newContext({ locale: "en-US", storageState: session, acceptDownloads: false });
    if (!values["deny-permissions"]) await grantPermissions(context, url.href);
    found = await findPages(context, { url: url.href, limit, perSection, ready: values["landing-ready"], keepCookies: values["keep-cookies"] });
    await context.close();
    console.log(`Found ${found.pages.length} pages to test and ${found.untested.length} to list as untested.`);
    let next = 0;
    // Each page has its own browser context, so pages do not affect each other.
    await Promise.all(Array.from({ length: Math.min(workers, found.pages.length) }, async () => {
      while (next < found.pages.length) {
        const index = next++;
        const address = new URL(found.pages[index].url);
        const name = restricted ? `Page ${index + 1}` : address.pathname + address.search;
        runs[index] = await scanState(browser, { name, actions: [] }, {
          ...common, url: address, target: address.origin + address.pathname, source: join(folder, `page-${index + 1}.json`),
          browserName: "chromium", interact, submitForms: values["submit-empty-forms"], openStates: true, waivers,
          explore: explore.presses, exploreSeed: explore.seed,
          ariaBaseline: values["aria-baselines"] && join(values["aria-baselines"], baselineName(address)),
          updateAria: values["update-aria-baselines"], aiJudgment,
        });
        console.log(`${name}: ${runs[index].result}`);
      }
    }));
  } finally {
    await browser.close();
  }

  // A screen reader follows one window, so these run one at a time after everything else.
  const spoken = [];
  if (listen) {
    for (const [index, page] of found.pages.entries()) {
      const address = new URL(page.url);
      spoken[index] = await readThrough({ ...common, url: address, target: address.origin + address.pathname, source: join(folder, `spoken-${index + 1}.json`), limit: items });
      spoken[index].case = `${runs[index].case} read by ${readerName}`;
      console.log(`${spoken[index].case}: ${spoken[index].result}`);
    }
  }

  // Compare the pages with each other: one control named differently on two pages, or two pages with one title.
  const usable = runs.filter((run) => run.result !== "blocked" && pageSite(run));
  addSiteFindings(runs, siteFindings(usable.map((run) => ({ ...pageSite(run), case: run.case }))));

  const [previous, approved] = [await load(observedFile), await load(approvedFile)];
  const observed = { schemaVersion: 1, at: new Date().toISOString(), site: kept(url.origin), role, pages: {} };
  const pages = runs.map((run, index) => {
    const key = kept(`${role} ${found.pages[index].url}`);
    const findings = run.checks.filter((check) => check.rule);
    const usable = run.result !== "blocked";
    const before = usable && previous?.pages[key]?.usable ? new Set(previous.pages[key].findings) : null;
    const keys = [...new Set(findings.map((check) => kept(findingKey(check))))];
    if (before) for (const check of findings) if (!before.has(kept(findingKey(check)))) check.change = "new";
    const heard = spoken[index]?.heard?.length ? spoken[index].heard.map(({ text }) => kept(text)) : null;
    // Only a complete pass can be compared, because a partial one always looks different.
    const tabStops = ["end-of-page", "cycle"].includes(run.tabEnd) ? run.tabStops.map(kept) : null;
    observed.pages[key] = { usable, findings: keys, tabStops, heard: heard ?? previous?.pages[key]?.heard ?? null };
    const accepted = approved?.pages[key];
    return {
      name: run.case, title: restricted ? "" : found.pages[index].title, result: run.result,
      failed: findings.filter(({ result }) => result === "fail").length, review: findings.filter(({ result }) => result === "needs-review").length,
      ...(before ? { added: keys.filter((item) => !before.has(item)).length, gone: [...before].filter((item) => !keys.includes(item)).length } : {}),
      behavior: accepted && usable ? [...describeChange("Tab order", accepted.tabStops, tabStops), ...describeChange(`What ${readerName} says`, accepted.heard, heard)] : [],
    };
  });
  mergeRepeated(runs);

  const entries = [];
  for (const [run, source] of [...runs.map((run, index) => [run, join(folder, `page-${index + 1}.json`)]), ...spoken.map((run, index) => [run, join(folder, `spoken-${index + 1}.json`)])]) {
    const saved = redactEvidence(run, restricted);
    entries.push({ run: saved, source });
    await writeJson(source, saved);
  }
  const notes = [
    "A problem that repeats on several pages, or after several buttons, is listed once.",
    ...(interact ? ["Menus, tabs, and dialogs were opened and scanned. Controls with names such as Delete, Send, or End were not pressed."] : ["Nothing was pressed, so hidden content is untested."]),
    ...(listen ? [] : ["No screen reader was used. Add --voiceover on a Mac or --nvda on Windows to hear each page read."]),
    ...(approved ? [] : ["No behavior has been approved yet. Check the Tab order and announcements once, then run with --approve."]),
    "No finding does not mean that a page passes. The checkpoint coverage of each page lists what still needs a person.",
  ];
  const workbook = await writeViolations(join(folder, "violations.xlsx"), entries);
  const report = join(folder, "index.html");
  await writeHtmlReport(report, entries, `Automatic audit: ${restricted ? role : url.host}`, {
    workbook, overview: { pages, notes, compared: Boolean(previous), untested: restricted ? found.untested.map(({ reason }) => ({ url: "An address", reason: reason.startsWith("Similar") ? "Similar to other pages" : reason })) : found.untested },
  });
  // Saved last, so an interrupted run does not replace the earlier record.
  await writeJson(observedFile, observed);
  const total = (name) => pages.reduce((sum, page) => sum + (page[name] ?? 0), 0);
  console.log(`${pages.length} pages. ${total("failed")} failures and ${total("review")} items to review before merging repeats.${previous ? ` ${total("added")} new and ${total("gone")} no longer found.` : ""}`);
  const changes = pages.reduce((sum, page) => sum + page.behavior.length, 0);
  if (changes) console.log(`${changes} changes since the approved behavior.`);
  console.log(report);
  process.exitCode = entries.some(({ run }) => run.result === "blocked") ? 2 : pages.some(({ result }) => result === "fail") ? 1 : 0;
}

if (import.meta.main) main().catch((error) => { console.error(error.message); process.exitCode = 2; });
