// Adds AI second opinions to the speech checks of saved audit reports.
// npm run ai-review -- results/nvda.json [more.json ...]
import { parseArgs } from "node:util";
import { readJson, writeJson } from "./files.mjs";
import { reviewReport } from "./ai-recipes.mjs";

try {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { model: { type: "string" }, limit: { type: "string", default: "40" } } });
  const model = values.model ?? process.env.A11Y_JUDGE_MODEL;
  if (!positionals.length || !model) throw new Error("Set A11Y_JUDGE_MODEL (a gateway provider/model ID) and pass one or more audit JSON reports.");
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) throw new Error("Set AI_GATEWAY_API_KEY or VERCEL_OIDC_TOKEN for the AI review.");
  for (const file of positionals) {
    const report = await readJson(file);
    const reviewed = await reviewReport(report, { model, limit: Number(values.limit) });
    await writeJson(file, report);
    const disagreements = (report.checks ?? []).filter((check) => check.aiReview?.assertions?.some(({ conveyed }) => conveyed === false));
    console.log(`${file}: reviewed ${reviewed} speech checks. The AI says ${disagreements.length} miss an expected part of the announcement.`);
    for (const check of disagreements) {
      console.log(`  step ${check.step} ${check.id} (${check.result}): ${check.aiReview.assertions.filter(({ conveyed }) => !conveyed).map(({ text, reason }) => `${text}: ${reason}`).join("; ")}`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
