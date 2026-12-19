import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { writeText } from "./files.mjs";

const escape = (value) => String(value ?? "—").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const json = (value) => escape(JSON.stringify(value, null, 2));
const label = (result) => escape(result?.replaceAll("-", " ") ?? "unknown");

async function renderScreenshot(step, source) {
  if (!step.screenshot) {
    return step.screenshotError ? `<p>Screenshot unavailable. ${escape(step.screenshotError)}</p>` : "";
  }
  try {
    const file = resolve(dirname(source), step.screenshot);
    const root = resolve(dirname(source));
    if (!file.startsWith(root + (process.platform === "win32" ? "\\" : "/")) || !file.endsWith(".png")) {
      throw new Error("Screenshot path is outside the report directory or is not a PNG.");
    }
    const bytes = await readFile(file);
    if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Invalid PNG.");
    return `<figure><img alt="Browser viewport after step ${escape(step.number)}" src="data:image/png;base64,${bytes.toString("base64")}"><figcaption>Viewport at failure, step ${escape(step.number)}</figcaption></figure>`;
  } catch (error) {
    return `<p>Screenshot unavailable. ${escape(error.message)}</p>`;
  }
}

function renderCheck(check) {
  const { id, result, step, key, ...details } = check;
  return `<div class="check"><p><strong>${escape(id)}</strong> <span class="badge ${escape(result)}">${label(result)}</span></p><pre>${json(details)}</pre></div>`;
}

async function renderRun({ run, source }) {
  const steps = await Promise.all((run.navigation ?? []).map(async (step) => {
    const checks = (run.checks ?? []).filter((check) => check.step === step.number);
    return `<li class="step">
      <details ${step.result === "fail" || step.result === "runner-error" ? "open" : ""}>
        <summary><strong>Step ${escape(step.number)} · ${escape(step.key)}</strong>
          <span class="badge ${escape(step.result)}">${label(step.result)}</span>
          <span class="duration">${escape(step.durationMs)} ms</span></summary>
        <p>Focus before <code>${escape(step.before)}</code> · Focus after <code>${escape(step.after)}</code></p>
        ${step.error ? `<p>${escape(step.error)}</p>` : ""}
        ${checks.map(renderCheck).join("")}
        ${await renderScreenshot(step, source)}
      </details>
    </li>`;
  }));
  const pending = (run.checks ?? []).filter((check) =>
    !(run.navigation ?? []).some((step) => step.number === check.step));
  const checkpoints = (run.checkpoints ?? []).map(({ id, title, result, checks }) =>
    `<tr><th scope="row">${escape(id)} ${escape(title)}</th><td><span class="badge ${escape(result)}">${label(result)}</span></td><td>${escape(checks)}</td></tr>`,
  ).join("");
  return `<section class="run">
    <h2>${escape(run.case)}</h2>
    <p class="meta">${escape(run.role)} · ${escape(run.screenReader)} · ${escape(run.driver ?? run.browser)} · <strong>${label(run.result)}</strong></p>
    <dl><dt>Target</dt><dd>${escape(run.target)}</dd><dt>Browser</dt><dd>${escape(run.browser)}</dd>
      <dt>Started</dt><dd>${escape(run.startedAt)}</dd><dt>Finished</dt><dd>${escape(run.finishedAt)}</dd>
      ${run.fault ? `<dt>Injected fixture fault</dt><dd>${escape(run.fault)}</dd>` : ""}</dl>
    ${run.errors?.length ? `<h3>Runner errors</h3><ul>${run.errors.map((error) => `<li>${escape(error)}</li>`).join("")}</ul>` : ""}
    ${run.coverage ? `<h3>Coverage</h3><p>${escape(run.coverage)}</p>` : ""}
    <table><caption>Checkpoint results</caption><thead><tr><th scope="col">Checkpoint</th><th scope="col">Result</th><th scope="col">Checks</th></tr></thead><tbody>${checkpoints}</tbody></table>
    <h3>Navigation steps</h3>
    ${steps.length ? `<ol class="navigation">${steps.join("")}</ol>` : "<p>No navigation steps recorded.</p>"}
    ${pending.length ? `<h3>Checks without a recorded navigation step</h3><ol>${pending.map((check) => `<li>Step ${escape(check.step)} ${renderCheck(check)}</li>`).join("")}</ol>` : ""}
    ${run.review?.length ? `<h3>Needs review</h3><ul>${run.review.map(({ id, help, count, targets }) => `<li>${escape(id)}. ${escape(help)} (${escape(count)} targets)${targets?.length ? `<pre>${json(targets)}</pre>` : ""}</li>`).join("")}</ul>` : ""}
  </section>`;
}

const styles = `
:root{color-scheme:light dark;--page:#f1f5f8;--panel:#fff;--ink:#17252d;--muted:#4c5d69;--line:#ccd8de;--accent:#005a64;--tint:#e5f1f2}
*{box-sizing:border-box}body{margin:0;background:var(--page);color:var(--ink);font:16px/1.55 system-ui,sans-serif}
main{width:min(100% - 2rem,70rem);margin:2rem auto 4rem}h1,h2,h3,p{margin-block:0 .7rem}h1{font-size:clamp(1.9rem,5vw,3.1rem);line-height:1.1}h2{font-size:1.45rem}h3{margin-top:1.25rem;font-size:1.12rem}
header,.run{padding:clamp(1rem,4vw,2rem);background:var(--panel);border:1px solid var(--line);border-radius:12px;margin-bottom:1rem}
.meta,.duration,figcaption{color:var(--muted)}button,.actions a{background:var(--tint);color:var(--ink);border:1px solid var(--line);border-radius:7px;padding:.5rem .75rem;font:inherit;cursor:pointer}
button:focus-visible,summary:focus-visible,.actions a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.actions{display:flex;flex-wrap:wrap;gap:.55rem;margin-top:1rem}
table{width:100%;border-collapse:collapse;text-align:left}caption{text-align:left;font-weight:700;margin-bottom:.3rem}th,td{border-bottom:1px solid var(--line);padding:.55rem .35rem;vertical-align:top}
dl{display:grid;grid-template-columns:max-content 1fr;gap:.2rem .8rem}dt{font-weight:650}dd{margin:0;overflow-wrap:anywhere}.navigation{padding-left:1.4rem}
.step{margin:.55rem 0;padding:.6rem;border:1px solid var(--line);border-radius:6px}.step summary{cursor:pointer}.step[open],.step details[open] summary{margin-bottom:.5rem}.duration{font-size:.875rem}
.badge{display:inline-block;color:var(--ink);background:var(--tint);border:1px solid var(--line);border-radius:.3rem;padding:0 .35rem;font-size:.875rem;margin-right:.25rem}.badge.fail,.badge.runner-error{border-color:#ad5436;font-weight:700}.badge.pass{border-color:#387b54}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--page);padding:.55rem;margin:.3rem 0 .7rem;font-size:.84rem}.check p{margin-bottom:.25rem}figure{margin:.7rem 0 0}img{width:auto;max-width:100%;height:auto;border:1px solid var(--line)}
@media(prefers-color-scheme:dark){:root{--page:#0e1b23;--panel:#15252f;--ink:#eef5f7;--muted:#b6c8d2;--line:#39515f;--accent:#77d4d6;--tint:#24414a}}
@media print{.actions{display:none}body,header,.run{background:#fff;color:#000}main{width:100%;margin:0}figure{break-inside:avoid}}
`;

const client = `
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], {type}));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
document.querySelector('#export-html').addEventListener('click', () =>
  download('accessibility-report.html', '<!doctype html>' + document.documentElement.outerHTML, 'text/html'));
document.querySelector('#export-json').addEventListener('click', () =>
  download('accessibility-evidence.json', document.querySelector('#evidence-json').textContent, 'application/json'));
document.querySelector('#export-print').addEventListener('click', () => {
  const closed = [...document.querySelectorAll('details:not([open])')];
  closed.forEach(details => { details.open = true; });
  window.print();
  closed.forEach(details => { details.open = false; });
});
`;

export async function writeHtmlReport(output, entries, title = "Accessibility audit", { workbook } = {}) {
  const body = await Promise.all(entries.map(renderRun));
  const evidence = entries.map(({ run }) => run);
  const excel = workbook ? (await readFile(workbook)).toString("base64") : null;
  await writeText(output, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>${escape(title)}</title><style>${styles}</style></head>
<body><main><header><h1>${escape(title)}</h1><p>${entries.length} recorded run${entries.length === 1 ? "" : "s"}</p>
<div class="actions"><button type="button" id="export-html">Download HTML</button><button type="button" id="export-json">Download JSON</button>
${excel ? `<a download="violations.xlsx" href="data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${excel}">Download Excel</a>` : ""}
<button type="button" id="export-print">Print / Save as PDF</button></div></header>
${body.join("\n")}
<script id="evidence-json" type="application/json">${JSON.stringify(evidence, null, 2).replaceAll("<", "\\u003c")}</script>
<script>${client}</script></main></body></html>\n`);
}
