import { readFile, realpath } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";

export async function readScreenshot(source, screenshot) {
  const root = await realpath(dirname(resolve(source)));
  const file = await realpath(resolve(root, screenshot));
  const inside = relative(root, file);
  if (!inside || inside === ".." || inside.startsWith(`..${sep}`) || isAbsolute(inside) || !file.endsWith(".png")) {
    throw new Error("Screenshot must be a PNG inside the report directory.");
  }
  const bytes = await readFile(file);
  if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Invalid PNG.");
  return bytes;
}
