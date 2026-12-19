// Joins the suite reports from several CI shards into one HTML report, Excel workbook, and suite.json.
//   node src/merge-reports.mjs --output results/merged shard-a/suite.json shard-b/suite.json
import { readFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { writeJson } from "./files.mjs";
import { writeHtmlReport } from "./reporting.mjs";
import { writeViolations } from "./violations.mjs";
import { appendHistory } from "./history.mjs";

const order = ["runner-error", "fail", "incomplete", "browser-only", "pass"];

export function mergedResult(results) {
  return order.find((result) => results.includes(result)) ?? "pass";
}

if (import.meta.main) {
  try {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { output: { type: "string", default: "results/merged" }, name: { type: "string" }, history: { type: "string" } } });
    if (!positionals.length) throw new Error("Give the suite.json files to merge.");
    const entries = [];
    const runs = [];
    const results = [];
    for (const file of positionals) {
      const summary = JSON.parse(await readFile(file, "utf8"));
      results.push(summary.result);
      for (const run of summary.runs) {
        // Reports written on Windows use backslashes.
        const source = resolve(dirname(file), run.evidence.replaceAll("\\", "/"));
        entries.push({ source, run: JSON.parse(await readFile(source, "utf8")) });
        runs.push({ ...run, evidence: relative(resolve(values.output), source).split(sep).join("/") });
      }
    }
    const result = mergedResult(results);
    const name = values.name ?? `Audit across ${positionals.length} machines`;
    await writeJson(join(values.output, "suite.json"), { name, result, runs });
    const workbook = await writeViolations(join(values.output, "violations.xlsx"), entries);
    const history = values.history ? await appendHistory(resolve(values.history), entries.map(({ run }) => run)) : [];
    await writeHtmlReport(join(values.output, "index.html"), entries, name, { workbook, history });
    console.log(`Merged ${entries.length} runs from ${positionals.length} shards: ${result}. Open ${join(values.output, "index.html")}.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
