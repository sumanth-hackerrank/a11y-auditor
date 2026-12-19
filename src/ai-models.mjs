// Chooses the model for the optional AI checks. Most options are free: Ollama on this computer or in a
// CI job, Gemini or Groq free tiers, or an AI command line tool that is already installed and signed
// in, such as Claude Code, Gemini CLI, or Codex.
//
//   A11Y_AI_PROVIDER     auto | ollama | gemini | groq | gateway | cli:claude | cli:gemini | cli:codex | cli:ollama
//                        auto picks the first of Claude Code, Codex, Gemini CLI, or a running Ollama.
//   A11Y_AI_MODEL        model ID; each provider has a default. A11Y_JUDGE_MODEL is read too, for older setups.
//   A11Y_AI_CONCURRENCY  calls at once (default 2, Ollama 1, rate-limited free tiers always 1).
//   A11Y_AI_CACHE        answer cache folder (default .cache/a11y-ai), or off.
import { execFile, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";
import { generateText, Output } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { z } from "zod";

const exec = promisify(execFile);

export const apiProviders = {
  gemini: { label: "Google Gemini", baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", keys: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], model: "gemini-2.5-flash", structured: true, minIntervalMs: 4500 },
  groq: { label: "Groq", baseURL: "https://api.groq.com/openai/v1", keys: ["GROQ_API_KEY"], model: "llama-3.3-70b-versatile", structured: false, minIntervalMs: 2500 },
  ollama: { label: "Ollama", baseURL: "http://127.0.0.1:11434/v1", keys: [], model: "qwen2.5:7b", structured: true, minIntervalMs: 0 },
};

// Each command gets the prompt and prints the answer. Images go in the way each tool accepts them:
// Claude Code reads the files with its Read tool, Gemini CLI takes @file references, Codex takes -i,
// and ollama run picks up image paths written in the prompt (vision models only).
export const cliTools = {
  claude: {
    label: "Claude Code CLI", command: "claude",
    build: ({ prompt, images, folder }) => ({
      args: ["-p", "--output-format", "text", ...(images.length ? ["--allowedTools", "Read", "--add-dir", folder] : [])],
      input: images.length ? `${prompt}\n\nLook at these screenshots with the Read tool before you answer:\n${images.join("\n")}\n` : prompt,
    }),
  },
  gemini: {
    label: "Gemini CLI", command: "gemini",
    build: ({ model, prompt, images }) => ({
      args: model ? ["-m", model] : [],
      input: images.length ? `${prompt}\n\nScreenshots: ${images.map((file) => `@${file}`).join(" ")}\n` : prompt,
    }),
  },
  codex: {
    label: "Codex CLI", command: "codex",
    build: ({ model, prompt, images }) => ({
      args: ["exec", "--skip-git-repo-check", ...(model ? ["-m", model] : []), ...images.flatMap((file) => ["-i", file]), "-"],
      input: prompt,
    }),
  },
  ollama: {
    label: "Ollama CLI", command: "ollama",
    build: ({ model, prompt, images }) => images.length
      ? { args: ["run", model || "qwen2.5vl:3b", "--format", "json", `${prompt}\n\n${images.join(" ")}`], input: "" }
      : { args: ["run", model || "qwen2.5:7b", "--format", "json"], input: prompt },
  },
};

async function commandExists(command) {
  try {
    await exec(command, ["--version"], { timeout: 15_000 });
    return true;
  } catch (error) {
    return error.code !== "ENOENT";
  }
}

const ollamaBase = (env) => (env.OLLAMA_HOST ? env.OLLAMA_HOST.replace(/\/$/, "").replace(/^(?!https?:)/, "http://") : "http://127.0.0.1:11434");

async function ollamaRunning(env) {
  try {
    return (await fetch(`${ollamaBase(env)}/api/tags`, { signal: AbortSignal.timeout(1500) })).ok;
  } catch {
    return false;
  }
}

// How many AI calls may run at once. Free tiers with a rate limit always run one at a time.
function withConcurrency(env, resolved, fallback) {
  const asked = Number.parseInt(env.A11Y_AI_CONCURRENCY ?? "", 10);
  const concurrency = resolved.minIntervalMs > 0 ? 1 : Number.isInteger(asked) && asked > 0 ? Math.min(asked, 8) : fallback;
  return { ...resolved, concurrency };
}

// Returns { model, label, minIntervalMs, concurrency } or { reason } when the AI checks cannot run.
export async function resolveAi(env = process.env, { exists = commandExists, reachable = ollamaRunning, autoByDefault = false } = {}) {
  const modelId = env.A11Y_AI_MODEL || env.A11Y_JUDGE_MODEL || "";
  let provider = (env.A11Y_AI_PROVIDER || "").trim().toLowerCase();
  // Older setups gave only a gateway model ID.
  if (!provider && modelId && (env.AI_GATEWAY_API_KEY || env.VERCEL_OIDC_TOKEN)) provider = "gateway";
  if (!provider && autoByDefault) provider = "auto";
  if (!provider) return { reason: "No AI provider is set. Set A11Y_AI_PROVIDER, for example to auto, ollama or cli:claude." };
  if (provider === "auto") {
    for (const name of ["claude", "codex", "gemini"]) {
      if (await exists(env.A11Y_AI_CLI && name === "claude" ? env.A11Y_AI_CLI : cliTools[name].command)) {
        return resolveAi({ ...env, A11Y_AI_PROVIDER: `cli:${name}` }, { exists });
      }
    }
    if (await reachable(env)) return resolveAi({ ...env, A11Y_AI_PROVIDER: "ollama" }, { exists });
    return { reason: "No AI tool was found: install and sign in to Claude Code, Codex, or Gemini CLI, or start Ollama. The AI checks were skipped." };
  }

  if (provider.startsWith("cli:")) {
    const tool = cliTools[provider.slice(4)];
    if (!tool) return { reason: `Unknown AI command line tool "${provider.slice(4)}". Use ${Object.keys(cliTools).map((name) => `cli:${name}`).join(", ")}.` };
    const command = env.A11Y_AI_CLI || tool.command;
    if (!await exists(command)) return { reason: `${tool.label} (${command}) is not installed or not on the PATH, so the AI checks were skipped.` };
    return withConcurrency(env, { label: `${tool.label}${modelId ? ` ${modelId}` : ""}`, minIntervalMs: 0, model: { kind: "cli", command, tool: provider.slice(4), modelId, label: tool.label } }, 2);
  }
  if (provider === "gateway") {
    if (!modelId) return { reason: "Set A11Y_AI_MODEL to a gateway provider/model ID." };
    if (!env.AI_GATEWAY_API_KEY && !env.VERCEL_OIDC_TOKEN) return { reason: "Set AI_GATEWAY_API_KEY for the AI Gateway." };
    return withConcurrency(env, { label: `AI Gateway ${modelId}`, minIntervalMs: 0, model: modelId }, 2);
  }
  const preset = apiProviders[provider];
  if (!preset) return { reason: `Unknown AI provider "${provider}". Use ${[...Object.keys(apiProviders), "gateway", ...Object.keys(cliTools).map((name) => `cli:${name}`)].join(", ")}.` };
  const apiKey = preset.keys.map((key) => env[key]).find(Boolean);
  if (preset.keys.length && !apiKey) return { reason: `Set ${preset.keys.join(" or ")} for ${preset.label}.` };
  const baseURL = provider === "ollama" && env.OLLAMA_HOST ? `${ollamaBase(env)}/v1` : preset.baseURL;
  const client = createOpenAICompatible({ name: provider, baseURL, apiKey: apiKey || "ollama", supportsStructuredOutputs: preset.structured });
  const id = modelId || preset.model;
  return withConcurrency(env, { label: `${preset.label} ${id}`, minIntervalMs: preset.minIntervalMs, model: client.chatModel(id) }, provider === "ollama" ? 1 : 2);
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

function runCli({ command, args, cwd }, input, timeoutMs) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["pipe", "pipe", "pipe"], cwd });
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

// Runs fn over items with at most limit calls at once, keeping the input order.
export async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker));
  return results;
}

const modelKey = (model) => (typeof model === "string" ? model : model?.kind === "cli" ? `${model.command} ${model.tool} ${model.modelId ?? ""}` : `${model?.provider} ${model?.modelId}`);

// Answers are kept on disk, keyed by everything that went into the request, so a rerun of an
// unchanged page costs nothing. A11Y_AI_CACHE=off turns this off; another value moves the folder.
export function cacheFolder(env = process.env) {
  const setting = env.A11Y_AI_CACHE ?? "";
  // Tests use mock models that must not share answers.
  if (setting.toLowerCase() === "off" || (!setting && env.NODE_TEST_CONTEXT)) return null;
  return resolve(setting || ".cache/a11y-ai");
}

async function cached(key, compute, folder = cacheFolder()) {
  if (!folder) return compute();
  const file = join(folder, `${key}.json`);
  try {
    return { ...JSON.parse(await readFile(file, "utf8")), fromCache: true };
  } catch {
    const value = await compute();
    await mkdir(folder, { recursive: true });
    await writeFile(file, JSON.stringify(value));
    return value;
  }
}

async function askOnce({ model, system, prompt, schema, maxOutputTokens, timeoutMs, images }, shape) {
  if (model?.kind === "cli") {
    const tool = cliTools[model.tool];
    const folder = images.length ? dirname(images[0]) : undefined;
    const { args, input } = tool.build({ model: model.modelId, prompt: `${system}\n\n${shape}\n\nInput:\n${prompt}\n`, images, folder });
    const text = await runCli({ command: model.command, args, cwd: folder }, input, Math.max(timeoutMs, 120_000));
    return schema.parse(extractJson(text));
  }
  const content = [{ type: "text", text: prompt }];
  for (const file of images) content.push({ type: "image", image: await readFile(file), mediaType: "image/png" });
  const { output } = await generateText({
    model,
    maxRetries: 3,
    maxOutputTokens,
    abortSignal: AbortSignal.timeout(timeoutMs),
    output: Output.object({ schema }),
    system: `${system}\n\n${shape}`,
    messages: [{ role: "user", content }],
  });
  return schema.parse(output);
}

// One structured answer from any of the providers above, validated against the schema. A malformed
// answer gets one more try that says what was wrong. images are paths to PNG files.
export async function generateJson({ model, system, prompt, schema, maxOutputTokens = 2000, timeoutMs = 60_000, images = [], cache = cacheFolder() }) {
  const shape = `Answer with one JSON object only, with no other text, that matches this JSON Schema: ${JSON.stringify(z.toJSONSchema(schema))}`;
  const hash = createHash("sha256").update(JSON.stringify([modelKey(model), system, prompt, shape]));
  for (const file of images) hash.update(await readFile(file));
  const request = { model, system, prompt, schema, maxOutputTokens, timeoutMs, images: images.map((file) => resolve(file)) };
  const answer = await cached(hash.digest("hex").slice(0, 32), async () => {
    try {
      return { output: await askOnce(request, shape) };
    } catch (error) {
      if (/did not answer|not installed|exited with code|aborted|timeout/i.test(error.message)) throw error;
      const retry = `${request.prompt}\n\nYour previous answer could not be used (${error.message.slice(0, 200)}). Answer again with only the JSON object.`;
      return { output: await askOnce({ ...request, prompt: retry }, shape) };
    }
  }, cache);
  return answer.output;
}
