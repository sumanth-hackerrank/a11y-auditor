// Chooses the model for the optional AI checks. Most options are free: GitHub Models (also in GitHub
// Actions, through GITHUB_TOKEN), Ollama on this computer, Gemini or Groq free tiers, or an AI command
// line tool that is already installed and signed in, such as Claude Code, Gemini CLI, or Codex.
//
//   A11Y_AI_PROVIDER  github | ollama | gemini | groq | gateway | cli:claude | cli:gemini | cli:codex | cli:ollama
//   A11Y_AI_MODEL     model ID; each provider has a default. A11Y_JUDGE_MODEL is read too, for older setups.
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { generateText, Output } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { z } from "zod";

const exec = promisify(execFile);

export const apiProviders = {
  github: { label: "GitHub Models", baseURL: "https://models.github.ai/inference", keys: ["GITHUB_MODELS_TOKEN", "GITHUB_TOKEN"], model: "openai/gpt-4.1-mini", structured: true, minIntervalMs: 4500 },
  gemini: { label: "Google Gemini", baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", keys: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], model: "gemini-2.5-flash", structured: true, minIntervalMs: 4500 },
  groq: { label: "Groq", baseURL: "https://api.groq.com/openai/v1", keys: ["GROQ_API_KEY"], model: "llama-3.3-70b-versatile", structured: false, minIntervalMs: 2500 },
  ollama: { label: "Ollama", baseURL: "http://127.0.0.1:11434/v1", keys: [], model: "qwen2.5:7b", structured: true, minIntervalMs: 0 },
};

// Each command reads the prompt on standard input and prints the answer.
export const cliTools = {
  claude: { label: "Claude Code CLI", command: "claude", args: () => ["-p", "--output-format", "text"] },
  gemini: { label: "Gemini CLI", command: "gemini", args: (model) => (model ? ["-m", model] : []) },
  codex: { label: "Codex CLI", command: "codex", args: (model) => ["exec", "--skip-git-repo-check", ...(model ? ["-m", model] : []), "-"] },
  ollama: { label: "Ollama CLI", command: "ollama", args: (model) => ["run", model || "qwen2.5:7b", "--format", "json"] },
};

async function commandExists(command) {
  try {
    await exec(command, ["--version"], { timeout: 15_000 });
    return true;
  } catch (error) {
    return error.code !== "ENOENT";
  }
}

// Returns { model, label, minIntervalMs } or { reason } when the AI checks cannot run.
export async function resolveAi(env = process.env, { exists = commandExists } = {}) {
  const modelId = env.A11Y_AI_MODEL || env.A11Y_JUDGE_MODEL || "";
  let provider = (env.A11Y_AI_PROVIDER || "").trim().toLowerCase();
  // Older setups gave only a gateway model ID.
  if (!provider && modelId && (env.AI_GATEWAY_API_KEY || env.VERCEL_OIDC_TOKEN)) provider = "gateway";
  if (!provider) return { reason: "No AI provider is set. Set A11Y_AI_PROVIDER, for example to github, ollama, or cli:claude." };

  if (provider.startsWith("cli:")) {
    const tool = cliTools[provider.slice(4)];
    if (!tool) return { reason: `Unknown AI command line tool "${provider.slice(4)}". Use ${Object.keys(cliTools).map((name) => `cli:${name}`).join(", ")}.` };
    const command = env.A11Y_AI_CLI || tool.command;
    if (!await exists(command)) return { reason: `${tool.label} (${command}) is not installed or not on the PATH, so the AI checks were skipped.` };
    return { label: `${tool.label}${modelId ? ` ${modelId}` : ""}`, minIntervalMs: 0, model: { kind: "cli", command, args: tool.args(modelId), label: tool.label } };
  }
  if (provider === "gateway") {
    if (!modelId) return { reason: "Set A11Y_AI_MODEL to a gateway provider/model ID." };
    if (!env.AI_GATEWAY_API_KEY && !env.VERCEL_OIDC_TOKEN) return { reason: "Set AI_GATEWAY_API_KEY for the AI Gateway." };
    return { label: `AI Gateway ${modelId}`, minIntervalMs: 0, model: modelId };
  }
  const preset = apiProviders[provider];
  if (!preset) return { reason: `Unknown AI provider "${provider}". Use ${[...Object.keys(apiProviders), "gateway", ...Object.keys(cliTools).map((name) => `cli:${name}`)].join(", ")}.` };
  const apiKey = preset.keys.map((key) => env[key]).find(Boolean);
  if (preset.keys.length && !apiKey) return { reason: `Set ${preset.keys.join(" or ")} for ${preset.label}.` };
  const baseURL = provider === "ollama" && env.OLLAMA_HOST ? `${env.OLLAMA_HOST.replace(/\/$/, "").replace(/^(?!https?:)/, "http://")}/v1` : preset.baseURL;
  const client = createOpenAICompatible({ name: provider, baseURL, apiKey: apiKey || "ollama", supportsStructuredOutputs: preset.structured });
  const id = modelId || preset.model;
  return { label: `${preset.label} ${id}`, minIntervalMs: preset.minIntervalMs, model: client.chatModel(id) };
}

// Pulls the first JSON object out of text that may be wrapped in a code block or prose.
export function extractJson(text) {
  const start = text.indexOf("{");
  if (start < 0) throw new Error("The AI answer held no JSON object.");
  let depth = 0;
  let quoted = false;
  for (let index = start; index < text.length; index++) {
    const char = text[index];
    if (quoted) {
      if (char === "\\") index++;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === "{") depth++;
    else if (char === "}" && --depth === 0) return JSON.parse(text.slice(start, index + 1));
  }
  throw new Error("The AI answer held an unfinished JSON object.");
}

function runCli({ command, args }, input, timeoutMs) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`${command} did not answer within ${Math.round(timeoutMs / 1000)} seconds.`));
    }, timeoutMs);
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error.code === "ENOENT" ? new Error(`${command} is not installed or not on the PATH.`) : error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else reject(new Error(`${command} exited with code ${code}: ${stderr.trim().slice(0, 300)}`));
    });
    child.stdin.end(input);
  });
}

// One structured answer from any of the providers above, validated against the schema.
export async function generateJson({ model, system, prompt, schema, maxOutputTokens = 2000, timeoutMs = 60_000 }) {
  const shape = `Answer with one JSON object only, with no other text, that matches this JSON Schema: ${JSON.stringify(z.toJSONSchema(schema))}`;
  if (model?.kind === "cli") {
    const text = await runCli(model, `${system}\n\n${shape}\n\nInput:\n${prompt}\n`, Math.max(timeoutMs, 120_000));
    return schema.parse(extractJson(text));
  }
  const { output } = await generateText({
    model,
    maxRetries: 3,
    maxOutputTokens,
    abortSignal: AbortSignal.timeout(timeoutMs),
    output: Output.object({ schema }),
    system: `${system}\n\n${shape}`,
    prompt,
  });
  return output;
}
