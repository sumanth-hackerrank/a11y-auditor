import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { readJson, writeJson } from "./files.mjs";
import { draftPlan } from "./planner.mjs";
import { planSchema } from "./checkpoints.mjs";

try {
  const { values } = parseArgs({
    options: {
      input: { type: "string" },
      catalog: { type: "string" },
      output: { type: "string" },
      model: { type: "string" },
      validate: { type: "string" },
    },
  });
  if (values.validate) {
    if (values.input || values.catalog || values.output || values.model) {
      throw new Error("Use --validate by itself to validate a saved plan.");
    }
    const plan = planSchema.parse(await readJson(values.validate));
    console.log(`Valid plan "${plan.name}" with ${plan.steps.length} steps.`);
  } else {
    const model = values.model ?? process.env.A11Y_PLAN_MODEL;
    if (!values.input || !values.catalog || !values.output || !model) {
      throw new Error("Set A11Y_PLAN_MODEL and pass --input, --catalog, and --output. The model must be a gateway provider/model ID.");
    }
    if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) {
      throw new Error("Set AI_GATEWAY_API_KEY or VERCEL_OIDC_TOKEN for plan generation.");
    }
    const plan = await draftPlan({
      model,
      description: await readFile(values.input, "utf8"),
      catalog: await readJson(values.catalog),
    });
    console.log(`Saved ${await writeJson(values.output, plan)}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
