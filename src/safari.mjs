// Drives Safari on macOS through AppleScript, for runs that must match what people heard with
// VoiceOver and Safari. Playwright's WebKit is not Safari, and safaridriver stops its session as soon
// as a real key is pressed, so pages open by AppleScript and keys go through System Events, as a
// person would press them.
import { execFile } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { promisify } from "node:util";

const exec = promisify(execFile);
const osascript = async (script, timeout = 15000) => (await exec("/usr/bin/osascript", ["-e", script], { timeout })).stdout.trim();
// AppleScript string literals accept the same escapes as JSON for quotes and backslashes.
const literal = (value) => JSON.stringify(String(value).replace(/[\r\n]+/g, " "));

// Lets AppleScript run JavaScript in Safari, and lets Tab reach links and buttons, as in ARIA-AT.
// Safari must be closed while its settings change.
export async function prepareSafari() {
  await osascript('tell application "Safari" to quit').catch(() => {});
  await delay(1500);
  const settings = [
    ["AllowJavaScriptFromAppleEvents", "true"], ["IncludeDevelopMenu", "true"], ["WebKitTabToLinksPreferenceKey", "true"],
    ["com.apple.Safari.ContentPageGroupIdentifier.WebKit2TabsToLinks", "true"], ["AutoOpenSafeDownloads", "false"],
  ];
  for (const [key, value] of settings) {
    await exec("/usr/bin/defaults", ["write", "com.apple.Safari", key, "-bool", value], { timeout: 5000 });
  }
}

const keyCodes = { Tab: 48, Space: 49, Enter: 36, Escape: 53, ArrowLeft: 123, ArrowRight: 124, ArrowDown: 125, ArrowUp: 126 };

export function safariBrowser() {
  let version = "";
  const run = (code) => osascript(`tell application "Safari" to do JavaScript ${literal(code)} in front document`);
  return {
    name: "safari",
    get version() {
      return version;
    },
    async start() {
      version = await osascript('version of application "Safari"');
      await osascript('tell application "Safari"\nactivate\nif (count of documents) = 0 then make new document\nend tell');
      try {
        await run("1 + 1");
      } catch (error) {
        throw new Error("Safari does not allow JavaScript from AppleScript. Run prepareSafari, or turn on Develop > Allow JavaScript from Apple Events.", { cause: error });
      }
    },
    async open(url) {
      await osascript(`tell application "Safari"\nactivate\nset URL of front document to ${literal(url)}\nend tell`);
      const deadline = Date.now() + 20000;
      while (Date.now() < deadline) {
        const state = await run("location.href + ' ' + document.readyState").catch(() => "");
        if (state === `${url} complete`) return;
        await delay(200);
      }
      throw new Error(`Safari did not finish loading ${url}.`);
    },
    evaluate: (code) => run(code),
    // A real mouse click on an element. Unlike a click from JavaScript, it also gives the page itself
    // keyboard focus, which Safari can otherwise leave in its toolbar after a page loads.
    async click(selector) {
      const at = await run(`(() => { const element = document.querySelector(${JSON.stringify(selector)}); if (!element) return ""; element.scrollIntoView({ block: "center" });
        const box = element.getBoundingClientRect(); const chrome = Math.max(0, window.outerHeight - window.innerHeight);
        return Math.round(window.screenX + (window.outerWidth - window.innerWidth) / 2 + box.left + box.width / 2) + "," + Math.round(window.screenY + chrome + box.top + box.height / 2); })()`);
      if (!/^\d+,\d+$/.test(at)) return false;
      await osascript(`tell application "System Events" to tell process "Safari" to click at {${at}}`);
      return true;
    },
    async front() {
      await osascript('tell application "Safari" to activate');
    },
    // A real key press through System Events, which VoiceOver hears like a person's.
    async press(key) {
      const [modifier, name] = key.includes("+") ? key.split("+") : [null, key];
      if (!Object.hasOwn(keyCodes, name)) throw new Error(`Safari runs do not support the key ${key}.`);
      const using = modifier ? ` using ${{ Shift: "shift", Alt: "option", Control: "control", Meta: "command" }[modifier]} down` : "";
      await osascript(`tell application "System Events" to key code ${keyCodes[name]}${using}`);
    },
    async close() {
      await osascript('tell application "Safari" to quit').catch(() => {});
    },
  };
}
