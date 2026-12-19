// Measures how closely this project's automated speech capture and its phrase checks agree with
// the screen reader output that people recorded for the W3C ARIA-AT project (https://aria-at.w3.org).
// Each scenario opens an ARIA-AT test page, runs its setup, presses Tab or Shift+Tab through the real
// screen reader, and compares what was captured with what the human tester heard and judged.
import { readdir, readFile, writeFile, appendFile, mkdir } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs } from "node:util";
import { containsPhrase } from "./checkpoints.mjs";
import { maximalPhrases } from "./screen-readers.mjs";

export { maximalPhrases };

export const ariaAtEndpoint = "https://aria-at.w3.org/api/graphql";
export const atIds = { nvda: "2", voiceover: "3" };
const commandFiles = { nvda: "nvda-commands.csv", voiceover: "voiceover_macos-commands.csv" };
const keysByCommand = { tab: "Tab", "shift+tab": "Shift+Tab" };

// RFC 4180 CSV with quoted fields, doubled quotes, and line breaks inside quotes.
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') { field += '"'; index++; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index++;
      row.push(field);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  row.push(field);
  if (row.some((value) => value !== "")) rows.push(row);
  const [header = [], ...body] = rows;
  return body.map((values) => Object.fromEntries(header.map((name, index) => [name.trim(), (values[index] ?? "").trim()])));
}

const readCsv = async (file) => parseCsv(await readFile(file, "utf8"));

// Reads the local ARIA-AT checkout: for each plan, the Tab and Shift+Tab scenarios and the page that runs their setup.
export async function loadPlans(root, at) {
  const base = join(root, "tests");
  const plans = [];
  for (const group of ["apg", "html"]) {
    let directories = [];
    try {
      directories = await readdir(join(base, group), { withFileTypes: true });
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    for (const entry of directories.filter((item) => item.isDirectory())) {
      const folder = join(base, group, entry.name);
      let tests;
      let commands;
      let references;
      try {
        [tests, commands, references] = await Promise.all([
          readCsv(join(folder, "data", "tests.csv")), readCsv(join(folder, "data", commandFiles[at])), readCsv(join(folder, "data", "references.csv")),
        ]);
      } catch (error) {
        if (error.code === "ENOENT") continue;
        throw error;
      }
      const page = references.find(({ refId }) => refId === "reference")?.value;
      if (!page) continue;
      const scenarios = [];
      for (const test of tests) {
        for (const { command } of commands.filter((item) => item.testId === test.testId)) {
          const key = keysByCommand[command.trim().toLowerCase()];
          if (!key) continue;
          // A command can be listed once for each mode. Tab behaves the same in both.
          if (scenarios.some((item) => item.testId === test.testId && item.key === key)) continue;
          const pagePath = test.setupScript ? page.replace(/\.html$/, `.${test.setupScript}.html`) : page;
          scenarios.push({ testId: test.testId, title: test.title, setupScript: test.setupScript || null, key, page: `${group}/${entry.name}/${pagePath}` });
        }
      }
      if (scenarios.length) plans.push({ directory: `${group}/${entry.name}`, scenarios });
    }
  }
  return plans;
}

// The list of final reports leaves out the results, so each chosen report is read on its own.
const listQuery = `query AccuracyReportList($atId: ID!) {
  testPlanReports(isFinal: true, atId: $atId) { id browser { key } testPlanVersion { testPlan { directory } } }
}`;
const reportQuery = `query AccuracyReport($id: ID!) {
  testPlanReport(id: $id) {
    id
    browser { key }
    testPlanVersion { testPlan { directory } }
    finalizedTestResults {
      test { title }
      atVersion { name }
      browserVersion { name }
      scenarioResults {
        output
        untestable
        scenario { commands { text } }
        assertionResults { passed assertion { text priority } }
      }
    }
  }
}`;

async function graphql(query, variables, { endpoint, fetcher }) {
  const response = await fetcher(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(120_000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.data || body.errors?.length) {
    throw new Error(`ARIA-AT returned HTTP ${response.status}: ${JSON.stringify(body?.errors ?? body).slice(0, 600)}`);
  }
  return body.data;
}

// One report per plan: Chrome first, then the newest (highest id).
export function chooseReports(list) {
  const best = new Map();
  for (const report of list ?? []) {
    const directory = report.testPlanVersion?.testPlan?.directory;
    if (!directory) continue;
    const score = [report.browser?.key === "chrome" ? 1 : 0, Number(report.id) || 0];
    const current = best.get(directory);
    if (!current || score[0] > current.score[0] || (score[0] === current.score[0] && score[1] > current.score[1])) best.set(directory, { report, score });
  }
  return [...best.values()].map(({ report }) => report);
}

export async function fetchReports(at, { endpoint = ariaAtEndpoint, fetcher = fetch, directories = null } = {}) {
  const { testPlanReports } = await graphql(listQuery, { atId: atIds[at] }, { endpoint, fetcher });
  const chosen = chooseReports(testPlanReports).filter((report) => !directories || directories.includes(report.testPlanVersion.testPlan.directory));
  const reports = [];
  for (const { id } of chosen) {
    const { testPlanReport } = await graphql(reportQuery, { id }, { endpoint, fetcher });
    if (testPlanReport) reports.push(testPlanReport);
  }
  return reports;
}

const commandKey = (commands = []) => {
  const text = commands.map((command) => command.text ?? command.id ?? "").join(" ").toLowerCase().replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim();
  return text === "tab" ? "Tab" : text === "shift+tab" ? "Shift+Tab" : null;
};

// Picks one report per plan: Chrome first, then the report with the most results, then the highest id.
export function humanResults(reports) {
  const best = new Map();
  for (const report of reports ?? []) {
    const directory = report.testPlanVersion?.testPlan?.directory;
    if (!directory || !report.finalizedTestResults?.length) continue;
    const score = [report.browser?.key === "chrome" ? 1 : 0, report.finalizedTestResults.length, Number(report.id) || 0];
    const current = best.get(directory);
    const better = !current || (() => {
      const index = score.findIndex((value, at) => value !== current.score[at]);
      return index >= 0 && score[index] > current.score[index];
    })();
    if (better) {
      best.set(directory, { report, score });
    }
  }
  const results = new Map();
  for (const [directory, { report }] of best) {
    for (const result of report.finalizedTestResults) {
      for (const scenario of result.scenarioResults ?? []) {
        const key = commandKey(scenario.scenario?.commands);
        if (!key || scenario.untestable || !scenario.output?.trim()) continue;
        const id = `${directory}|${result.test.title.trim().toLowerCase()}|${key}`;
        // A test can list the same command in two modes. Keep the first.
        if (results.has(id)) continue;
        results.set(id, {
          output: scenario.output.trim(), reportId: report.id, browser: report.browser?.key ?? null,
          atVersion: result.atVersion?.name ?? null, browserVersion: result.browserVersion?.name ?? null,
          assertions: (scenario.assertionResults ?? []).filter(({ passed }) => typeof passed === "boolean")
            .map(({ passed, assertion }) => ({ text: assertion.text, priority: assertion.priority ?? null, passed })),
        });
      }
    }
  }
  return results;
}

export const scenarioKey = (directory, scenario) => `${directory}|${scenario.title.trim().toLowerCase()}|${scenario.key}`;

// VoiceOver adds usage hints, such as "You are currently on a button. To click this button, press
// Control-Option-Space." Testers often recorded them, but they are not part of the announcement.
export const withoutHints = (text) => (text ?? "").replace(/You are currently (?:on|in)\b[\s\S]*$/i, "").trim();

// Speech words, ignoring punctuation, case, and the replacement character some testers pasted.
export const wordsOf = (text) => (text ?? "").normalize("NFKC").toLowerCase().replace(/[\uFFFC\uFFFD]/g, " ").match(/[\p{L}\p{N}]+/gu) ?? [];

// How much of what the person heard the automation also captured, counting repeated words.
export function recall(human, captured) {
  const expected = wordsOf(withoutHints(human));
  if (!expected.length) return null;
  const pool = new Map();
  for (const word of wordsOf(captured)) pool.set(word, (pool.get(word) ?? 0) + 1);
  let found = 0;
  for (const word of expected) {
    if (pool.get(word) > 0) {
      found++;
      pool.set(word, pool.get(word) - 1);
    }
  }
  return found / expected.length;
}

const roleWords = {
  checkbox: ["check box", "checkbox", "tick box"], "radio button": ["radio button"], radio: ["radio button"],
  "radio group": ["radio group", "grouping", "group"], radiogroup: ["radio group", "grouping", "group"],
  button: ["button"], "menu button": ["menu button", "pop up button", "popup button", "button"], link: ["link"],
  menu: ["menu"], "menu item": ["menu item"], menuitem: ["menu item"], menubar: ["menu bar"], "menu bar": ["menu bar"],
  tab: ["tab"], "tab list": ["tab control", "tab list", "tab group"], tablist: ["tab control", "tab list", "tab group"], "tab panel": ["property page", "tab panel"],
  slider: ["slider"], switch: ["switch", "toggle button"], "toggle button": ["toggle button", "button"],
  combobox: ["combo box", "combobox", "pop up button"], "combo box": ["combo box", "combobox", "pop up button"],
  listbox: ["list box", "list"], "list box": ["list box", "list"], dialog: ["dialog"], heading: ["heading"],
  group: ["grouping", "group"], textbox: ["edit", "text field", "edit text"], "spin button": ["spin button", "stepper"],
  spinbutton: ["spin button", "stepper"], grid: ["grid"], table: ["table"], "column header": ["column header", "column"],
  "row header": ["row header", "row"], meter: ["meter", "level indicator", "progress"], region: ["region"], navigation: ["navigation"],
  main: ["main"], banner: ["banner"], complementary: ["complementary"], form: ["form"], alert: ["alert"], list: ["list"],
};
const stateWords = {
  "not checked": { say: ["not checked", "unchecked", "unticked"] },
  unchecked: { say: ["not checked", "unchecked", "unticked"] },
  // VoiceOver says "selected" for a checked radio button.
  checked: { say: ["checked", "ticked", "selected"], unless: ["not checked", "unchecked", "unticked", "half checked", "partially checked", "not selected"] },
  "partially checked": { say: ["half checked", "partially checked", "mixed"] }, mixed: { say: ["half checked", "partially checked", "mixed"] },
  "not pressed": { say: ["not pressed"] }, pressed: { say: ["pressed", "selected"], unless: ["not pressed"] },
  expanded: { say: ["expanded"] }, collapsed: { say: ["collapsed"] },
  "not selected": { say: ["not selected"] }, selected: { say: ["selected"], unless: ["not selected"] },
  on: { say: ["on", "checked", "pressed"], unless: ["off", "not checked", "not pressed"] }, off: { say: ["off", "not checked", "not pressed", "unchecked"] },
  disabled: { say: ["disabled", "unavailable", "dimmed"] }, required: { say: ["required"] }, invalid: { say: ["invalid"] },
};

const anyPhrase = (speech, list) => list.some((phrase) => containsPhrase([speech], phrase));
// NVDA can split a word such as "W3C" into "W 3C", so names also match with the spaces left out.
const squash = (value) => wordsOf(value).join("");
const hasText = (speech, term) => containsPhrase([speech], term) || (squash(term).length > 3 && squash(speech).includes(squash(term)));

// A transparent stand-in for a person: decides an ARIA-AT assertion from speech text alone, the way
// this project checks control speech. Returns null when it cannot judge the assertion.
export function judgeAssertion(statement, spoken) {
  const speech = withoutHints(spoken);
  const text = statement.split("|")[0].trim();
  const negative = /\bis not conveyed\b/i.test(text);
  const quoted = [...text.matchAll(/'([^']+)'/g)].map(([, value]) => value.trim());
  const numbers = [...text.matchAll(/,\s*(\d+)\s*,/g)].map(([, value]) => value);
  const terms = quoted.length ? quoted : numbers;
  let heard = null;
  if (/^(?:list|group|tab list|tab panel|menu|grid|table|dialog) boundary is conveyed/i.test(text)) {
    const role = text.match(/^(.+?) boundary/i)[1].toLowerCase().replace(/\s+/g, " ");
    heard = anyPhrase(speech, roleWords[role] ?? [role]);
  } else if (!terms.length) {
    return null;
  } else if (/^(?:numeric|minimum|maximum) value\b/i.test(text)) {
    // Whether a bare number counts depends on how the person heard the rest of the value.
    return null;
  } else if (/^row number\b/i.test(text)) {
    heard = terms.every((term) => containsPhrase([speech], `row ${term}`));
  } else if (/^column number\b/i.test(text)) {
    heard = terms.every((term) => containsPhrase([speech], `column ${term}`));
  } else if (/^position\b/i.test(text)) {
    heard = terms.every((term) => containsPhrase([speech], `${term} of`));
  } else if (/^number of items\b/i.test(text)) {
    heard = terms.every((term) => containsPhrase([speech], `of ${term}`) || containsPhrase([speech], `${term} items`));
  } else if (/^(?:role|change in role)\b/i.test(text) || /\brole of\b/i.test(text)) {
    heard = terms.every((term) => anyPhrase(speech, roleWords[term.toLowerCase()] ?? [term]));
  } else if (/\bstate\b/i.test(text)) {
    heard = terms.every((term) => {
      const state = stateWords[term.toLowerCase()];
      if (!state) return containsPhrase([speech], term);
      return anyPhrase(speech, state.say) && !(state.unless && anyPhrase(speech, state.unless));
    });
  } else {
    heard = terms.every((term) => hasText(speech, term));
  }
  return negative ? !heard : heard;
}

const ratio = (part, whole) => (whole ? part / whole : null);
const percent = (value) => (value === null || value === undefined ? "n/a" : `${Math.round(value * 100)}%`);

export function summarizeAccuracy(rows) {
  const measured = rows.filter((row) => row.human);
  const captured = measured.filter((row) => row.captured.length);
  const verdicts = (key) => measured.flatMap((row) => row.assertions.filter((item) => typeof item[key] === "boolean").map((item) => item[key] === item.human));
  const agree = (key) => ratio(verdicts(key).filter(Boolean).length, verdicts(key).length);
  const assertions = measured.flatMap((row) => row.assertions);
  const missed = measured.flatMap((row) => row.assertions.filter((item) => item.human === true && item.fromCapture === false));
  const falseAlarms = measured.flatMap((row) => row.assertions.filter((item) => item.human === false && item.fromCapture === true));
  return {
    scenarios: rows.length,
    withHumanResult: measured.length,
    captured: captured.length,
    errors: rows.filter((row) => row.error).length,
    captureRate: ratio(captured.length, measured.length),
    meanRecall: ratio(measured.reduce((sum, row) => sum + (row.recall ?? 0), 0), measured.length),
    closeToHuman: ratio(measured.filter((row) => (row.recall ?? 0) >= 0.8).length, measured.length),
    assertions: assertions.length,
    ruleJudgedOnHumanOutput: verdicts("fromHumanOutput").length,
    ruleAgreementOnHumanOutput: agree("fromHumanOutput"),
    ruleJudgedOnCapture: verdicts("fromCapture").length,
    ruleAgreementOnCapture: agree("fromCapture"),
    aiJudged: verdicts("fromAi").length,
    aiAgreementOnCapture: agree("fromAi"),
    missedByCapture: missed.length,
    falseAlarmsOnCapture: falseAlarms.length,
  };
}

export function markdownReport({ at, summary, rows, meta }) {
  const lines = [
    `## ARIA-AT accuracy: ${at === "nvda" ? "NVDA" : "VoiceOver"}`,
    "",
    `Compared with human results from ${meta.reports} final ARIA-AT reports (${meta.source}). ${meta.browser}.`,
    "",
    "| Measure | Result |",
    "| --- | --- |",
    `| Scenarios with a human result | ${summary.withHumanResult} of ${summary.scenarios} |`,
    `| Speech captured | ${percent(summary.captureRate)} (${summary.captured}) |`,
    `| Words of the human output also captured, on average | ${percent(summary.meanRecall)} |`,
    `| Scenarios where the capture holds at least 80% of the human output | ${percent(summary.closeToHuman)} |`,
    `| Phrase checks that agree with the human verdict, using the human output | ${percent(summary.ruleAgreementOnHumanOutput)} of ${summary.ruleJudgedOnHumanOutput} |`,
    `| Phrase checks that agree with the human verdict, using the automated capture | ${percent(summary.ruleAgreementOnCapture)} of ${summary.ruleJudgedOnCapture} |`,
    `| AI checks that agree with the human verdict, using the automated capture | ${summary.aiJudged ? `${percent(summary.aiAgreementOnCapture)} of ${summary.aiJudged}` : "not run"} |`,
    `| Conveyed according to the person, missed in the capture | ${summary.missedByCapture} |`,
    `| Not conveyed according to the person, found in the capture | ${summary.falseAlarmsOnCapture} |`,
    `| Scenarios that failed to run | ${summary.errors} |`,
    "",
    "<details><summary>Lowest agreement</summary>",
    "",
    "| Plan | Test | Key | Human output | Captured | Recall |",
    "| --- | --- | --- | --- | --- | --- |",
    ...rows.filter((row) => row.human).sort((a, b) => (a.recall ?? 0) - (b.recall ?? 0)).slice(0, 25).map((row) =>
      `| ${row.directory} | ${row.title} | ${row.key} | ${withoutHints(row.human.output).replace(/\s+/g, " ").replaceAll("|", "/").slice(0, 140)} | ${(row.error ? `error: ${row.error}` : row.captured.join(" / ")).replaceAll("|", "/").slice(0, 140)} | ${percent(row.recall)} |`),
    "",
    "</details>",
    "",
  ];
  return lines.join("\n");
}

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };

// Serves the ARIA-AT tests folder, and nothing above it.
export async function serveFolder(folder) {
  const root = resolve(folder);
  const server = createServer(async (request, response) => {
    try {
      const path = normalize(join(root, decodeURIComponent(new URL(request.url, "http://localhost").pathname)));
      if (path !== root && !path.startsWith(root + sep)) return response.writeHead(403).end();
      const body = await readFile(path);
      response.writeHead(200, { "Content-Type": types[extname(path)] ?? "application/octet-stream" }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done, fail) => server.once("error", fail).listen(0, "127.0.0.1", done));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => new Promise((done) => { server.closeAllConnections(); server.close(done); }) };
}

// Waits until the reader has been quiet for a moment after the last new phrase.
async function listen(reader, { quietMs = 1000, maxMs = 6000 } = {}) {
  const started = Date.now();
  let heard = [];
  let changed = Date.now();
  while (Date.now() - started < maxMs) {
    await delay(150);
    const now = await reader.spokenPhraseLog();
    if (now.length !== heard.length) {
      heard = now;
      changed = Date.now();
    } else if (heard.length && Date.now() - changed >= quietMs) break;
  }
  return maximalPhrases(heard);
}

export async function runScenario(page, reader, address, scenario, timing = {}) {
  await page.goto(address, { waitUntil: "load", timeout: 20000 });
  await page.bringToFront();
  const setup = page.locator(".button-run-test-setup");
  if (await setup.count()) await setup.click({ timeout: 5000 });
  await delay(timing.settleMs ?? 600);
  await reader.clearSpokenPhraseLog();
  await reader.press(page, scenario.key, true);
  return listen(reader, timing);
}

async function main() {
  const { values } = parseArgs({ options: {
    "aria-at": { type: "string" }, at: { type: "string" }, output: { type: "string", default: "results/aria-at" },
    plans: { type: "string" }, limit: { type: "string" }, reports: { type: "string" }, "save-reports": { type: "string" },
    "judge-model": { type: "string" }, "quiet-ms": { type: "string", default: "1000" }, "max-ms": { type: "string", default: "6000" },
  } });
  if (!values["aria-at"]) throw new Error("Pass --aria-at with the path of a w3c/aria-at checkout.");
  const at = values.at ?? { darwin: "voiceover", win32: "nvda" }[process.platform];
  if (!Object.hasOwn(atIds, at)) throw new Error("Pass --at nvda or --at voiceover.");
  const wanted = values.plans?.split(",").map((plan) => plan.trim()).filter(Boolean);
  const limit = values.limit ? Number(values.limit) : Infinity;
  const timing = { quietMs: Number(values["quiet-ms"]), maxMs: Number(values["max-ms"]) };

  const plans = (await loadPlans(values["aria-at"], at)).filter(({ directory }) => !wanted || wanted.some((plan) => directory.endsWith(plan)));
  const reports = values.reports ? JSON.parse(await readFile(values.reports, "utf8")) : await fetchReports(at, { directories: plans.map(({ directory }) => directory) });
  if (values["save-reports"]) await writeFile(values["save-reports"], JSON.stringify(reports));
  const human = humanResults(reports);
  const commandsSeen = new Set(reports.flatMap((report) => (report.finalizedTestResults ?? []).flatMap((result) => (result.scenarioResults ?? []).map((item) => (item.scenario?.commands ?? []).map((command) => command.text).join(" + ")))));
  console.log(`ARIA-AT has ${reports.length} final ${at} reports with ${human.size} Tab or Shift+Tab results. Commands seen include: ${[...commandsSeen].slice(0, 12).join(" | ")}.`);
  console.log(`Local plans: ${plans.length}. Examples: ${plans.slice(0, 2).flatMap(({ directory, scenarios }) => scenarios.slice(0, 2).map((item) => scenarioKey(directory, item))).join(" ; ")}. Human examples: ${[...human.keys()].slice(0, 4).join(" ; ")}.`);
  const queue = plans.flatMap(({ directory, scenarios }) => scenarios.map((scenario) => ({ directory, ...scenario, human: human.get(scenarioKey(directory, scenario)) ?? null })))
    .filter((scenario) => scenario.human).slice(0, limit);
  if (!queue.length) throw new Error(`No ARIA-AT scenario has both a local test page and a final ${at} result.`);
  console.log(`${queue.length} Tab and Shift+Tab scenarios from ${new Set(queue.map(({ directory }) => directory)).size} plans have a human ${at} result.`);

  const modelId = values["judge-model"] ?? process.env.A11Y_JUDGE_MODEL;
  const judge = modelId && (process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN) ? (await import("./ai-recipes.mjs")).judgeSpeech : null;
  if (modelId && !judge) console.log("Skipped the AI checks: set AI_GATEWAY_API_KEY to run them.");

  const { createAuditSession, verifyCapture } = await import("./audit.mjs");
  const session = createAuditSession({ browserOnly: false });
  const server = await serveFolder(join(values["aria-at"], "tests"));
  const rows = [];
  let browserName = "";
  try {
    const { browser, reader } = await session.open();
    browserName = `Chromium ${browser.version()}`;
    await verifyCapture(browser, reader, { speechMs: 6000 });
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    for (const [index, scenario] of queue.entries()) {
      const row = { directory: scenario.directory, testId: scenario.testId, title: scenario.title, key: scenario.key, human: scenario.human, captured: [], recall: null, assertions: [] };
      try {
        row.captured = await runScenario(page, reader, new URL(scenario.page, server.url).href, scenario, timing);
      } catch (error) {
        row.error = error.message.split("\n")[0].slice(0, 200);
      }
      const speech = row.captured.join(". ");
      row.recall = recall(scenario.human.output, speech);
      let aiVerdicts = null;
      if (judge && row.captured.length && scenario.human.assertions.length) {
        try {
          aiVerdicts = await judge({ model: modelId, screenReader: at, speech: row.captured, assertions: scenario.human.assertions.map(({ text }) => text) });
        } catch (error) {
          row.aiError = error.message.slice(0, 200);
        }
      }
      row.assertions = scenario.human.assertions.map(({ text, priority, passed }, item) => ({
        text, priority, human: passed, fromHumanOutput: judgeAssertion(text, scenario.human.output),
        fromCapture: row.captured.length ? judgeAssertion(text, speech) : false, fromAi: aiVerdicts?.[item]?.conveyed ?? null,
      }));
      rows.push(row);
      const flat = (text) => text.replace(/\s+/g, " ").trim();
      console.log(`${index + 1}/${queue.length} ${scenario.directory} | ${scenario.title} | ${scenario.key} | recall ${row.recall === null ? "n/a" : row.recall.toFixed(2)} | heard: ${row.error ? `error ${row.error}` : flat(row.captured.join(" / "))} | person heard: ${flat(withoutHints(scenario.human.output))}`);
    }
    await context.close();
  } finally {
    await server.close();
    await session.close().catch((error) => console.error(error.message));
  }

  const summary = summarizeAccuracy(rows);
  const meta = { reports: new Set(queue.map(({ human: item }) => item.reportId)).size, source: ariaAtEndpoint, browser: `Run with ${browserName}; ARIA-AT ${at === "nvda" ? "NVDA results use Chrome" : "VoiceOver results mostly use Safari"}` };
  const markdown = markdownReport({ at, summary, rows, meta });
  await mkdir(values.output, { recursive: true });
  await writeFile(join(values.output, `${at}.json`), JSON.stringify({ at, measuredAt: new Date().toISOString(), meta, summary, rows }, null, 2));
  await writeFile(join(values.output, `${at}.md`), markdown);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`);
  console.log(markdown);
  console.log(`ACCURACY_SUMMARY ${JSON.stringify({ at, ...summary })}`);
  for (const row of rows) {
    for (const item of row.assertions.filter((entry) => typeof entry.fromCapture === "boolean" && entry.fromCapture !== entry.human)) {
      console.log(`DISAGREE ${at} | ${row.directory} | ${row.title} | ${item.text} | person: ${item.human} | phrase check on their output: ${item.fromHumanOutput} | on capture: ${item.fromCapture} | person heard: ${withoutHints(row.human.output).replace(/\s+/g, " ")} | captured: ${row.captured.join(" / ").replace(/\s+/g, " ")}`);
    }
  }
  process.exitCode = summary.captured === 0 ? 2 : 0;
}

if (import.meta.main) main().catch((error) => { console.error(error.message); process.exitCode = 2; });
