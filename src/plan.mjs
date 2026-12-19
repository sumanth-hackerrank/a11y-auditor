import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { readJson, writeJson } from "./files.mjs";
import { approveDraft, draftPlan } from "./planner.mjs";
import { planSchema } from "./checkpoints.mjs";

try {
  const { values } = parseArgs({
    options: {
      input: { type: "string" },
      catalog: { type: "string" },
      output: { type: "string" },
      model: { type: "string" },
      validate: { type: "string" },
      approve: { type: "string" },
    },
  });
  if (values.validate) {
    if (values.input || values.catalog || values.output || values.model || values.approve) {
      throw new Error("Use --validate by itself to validate a saved plan.");
    }
    const plan = planSchema.parse(await readJson(values.validate));
    console.log(`Valid plan "${plan.name}" with ${plan.steps.length} steps.`);
  } else if (values.approve) {
    if (!values.input || !values.output || values.model || values.catalog) {
      throw new Error("After checking each step against the QA case, supply --approve draft.json --input case.md --output plan.json.");
    }
    const result = approveDraft(await readJson(values.approve), await readFile(values.input, "utf8"));
    console.log(`Saved reviewed plan ${await writeJson(values.output, result)}`);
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
