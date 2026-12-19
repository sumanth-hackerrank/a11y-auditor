// Guidepup's Virtual Screen Reader: predicts what a screen reader would say from the page's
// accessibility tree, in the browser, on any operating system, in seconds. It is a fast lane for every
// pull request; real VoiceOver and NVDA stay the reference, and the accuracy run measures how far the
// prediction is from what people heard.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let bundle = null;

// The browser build is an ES module that ends with an export list. It is turned into one assignment,
// so the page gets window.__guidepupVirtual without loading anything from the network.
async function browserBundle() {
  if (bundle) return bundle;
  const file = require.resolve("@guidepup/virtual-screen-reader/browser.js");
  const source = await readFile(file, "utf8");
  const exports = [...source.matchAll(/export\s*\{([^}]*)\}\s*;?/g)].at(-1);
  if (!exports) throw new Error("The Virtual Screen Reader browser build has no export list.");
  const names = exports[1].split(",").map((part) => part.trim()).filter(Boolean).map((part) => {
    const [local, exported = local] = part.split(/\s+as\s+/);
    return `${JSON.stringify(exported.trim())}: ${local.trim()}`;
  });
  bundle = `${source.slice(0, exports.index)}window.__guidepupVirtual = { ${names.join(", ")} };${source.slice(exports.index + exports[0].length)}`;
  return bundle;
}

const keyName = (key) => ({ Space: "Space", " ": "Space" }[key] ?? key);

export function virtualReader() {
  let page = null;
  async function attach(target) {
    page = target;
    const started = await target.evaluate(() => Boolean(window.__guidepupVirtualStarted)).catch(() => false);
    if (started) return;
    if (!await target.evaluate(() => Boolean(window.__guidepupVirtual)).catch(() => false)) {
      await target.addScriptTag({ content: await browserBundle(), type: "module" });
      await target.waitForFunction(() => Boolean(window.__guidepupVirtual), undefined, { timeout: 10_000 });
    }
    await target.evaluate(async () => {
      await window.__guidepupVirtual.virtual.start({ container: document.body, displayCursor: false });
      window.__guidepupVirtualStarted = true;
    });
  }
  const run = (body, argument) => (page ? page.evaluate(body, argument) : Promise.resolve(undefined));
  return {
    name: "virtual",
    driver: "Guidepup Virtual Screen Reader",
    captureKind: "predicted speech",
    start: async () => {},
    async stop() {
      if (page && !page.isClosed()) await run(() => window.__guidepupVirtualStarted && window.__guidepupVirtual.virtual.stop()).catch(() => {});
    },
    async clearSpokenPhraseLog() {
      await run(() => window.__guidepupVirtualStarted && window.__guidepupVirtual.virtual.clearSpokenPhraseLog()).catch(() => {});
    },
    async spokenPhraseLog() {
      return (await run(() => (window.__guidepupVirtualStarted ? window.__guidepupVirtual.virtual.spokenPhraseLog() : [])).catch(() => [])) ?? [];
    },
    async press(target, key) {
      await attach(target);
      await target.evaluate((name) => window.__guidepupVirtual.virtual.press(name), keyName(key));
    },
    virtual: async (command) => run((name) => window.__guidepupVirtual.virtual[name](), command),
    positions: false,
    cursorNext: () => run(() => window.__guidepupVirtual.virtual.next()),
  };
}
