import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { readJson, writeJson } from "./files.mjs";
import { writeHtmlReport } from "./reporting.mjs";
import { writeViolations } from "./violations.mjs";
import { compareRuns, loadRuns, sentence } from "./compare.mjs";

try {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      format: { type: "string", default: "html" },
      output: { type: "string" },
      title: { type: "string", default: "Accessibility audit" },
      "redact-screenshots": { type: "boolean" },
      baseline: { type: "string" },
    },
  });
  if (!positionals.length || !["html", "json", "xlsx"].includes(values.format)) {
    throw new Error("Usage: npm run report -- [--format html|json|xlsx] [--output path] [--baseline earlier-run.json] run.json [another-run.json]");
  }
  const entries = await Promise.all(positionals.map(async (source) => {
    const run = await readJson(source);
    if (!Array.isArray(run.checks)) throw new Error(`Expected individual audit evidence in ${source}.`);
    if (run.result === "pass" && run.schemaVersion !== 2) {
      run.result = "incomplete";
      run.coverage = "This historical pass predates required-checkpoint and evidence validation. Rerun it before using the result for sign-off.";
    }
    return { run, source };
  }));
  // With a baseline, new findings are marked and the HTML report opens with what is new, fixed and still open.
  const comparison = values.baseline ? compareRuns(await loadRuns(values.baseline), entries.map(({ run }) => run)) : null;
  if (comparison) console.log(`Compared with the baseline: ${sentence(comparison)}`);
  const output = values.output ?? `results/export.${values.format}`;
  if (values.format === "html") {
    const workbook = await writeViolations(`${output.replace(/\.html$/i, "")}-violations.xlsx`, entries);
    await writeHtmlReport(output, entries, values.title, { workbook, redact: values["redact-screenshots"], comparison });
  } else if (values.format === "xlsx") await writeViolations(output, entries);
  else await writeJson(output, entries.map(({ run }) => run));
  console.log(resolve(output));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
