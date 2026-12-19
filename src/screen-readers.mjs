import { execFile } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { promisify } from "node:util";

const exec = promisify(execFile);
const voiceOverApp = "/System/Library/CoreServices/VoiceOver.app";

async function runningVoiceOver() {
  try {
    const { stdout } = await exec("/usr/bin/pgrep", ["-x", "VoiceOver"], { timeout: 2000 });
    return new Set(stdout.trim().split("\n").filter(Boolean));
  } catch (error) {
    if (error.code === 1) return new Set();
    throw error;
  }
}

async function lastVoiceOverPhrase(seconds = 3) {
  try {
    const { stdout } = await exec("/usr/bin/osascript", [
      "-e", `with timeout of ${seconds} seconds
tell application "VoiceOver"
  with transaction
    return content of last phrase
  end transaction
end tell
end timeout`,
    ], { timeout: seconds * 1000 + 1500 });
    return stdout.trim();
  } catch (error) {
    const detail = error.killed ? "The AppleScript request timed out." : "The AppleScript request failed.";
    throw new Error(`VoiceOver speech is unavailable. ${detail} Enable VoiceOver AppleScript control and allow automation for the launcher.`, { cause: error });
  }
}

async function currentVoiceOverPhrase() {
  try {
    return await lastVoiceOverPhrase();
  } catch (error) {
    if (!error.cause?.killed && !error.cause?.message?.includes("(-1712)")) throw error;
    return lastVoiceOverPhrase(8);
  }
}

function appleScriptVoiceOver() {
  let ownedPids = new Set();
  let previousPhrase = "";
  let phrases = [];
  let awaitingFirstPhrase = false;
  return {
    name: "voiceover",
    driver: "AppleScript",
    async start() {
      const wasRunning = (await runningVoiceOver()).size > 0;
      if (!wasRunning) await exec("/usr/bin/open", ["-a", voiceOverApp], { timeout: 5000 });
      const deadline = Date.now() + 25000;
      let readinessError;
      while (Date.now() < deadline) {
        const pids = await runningVoiceOver();
        if (pids.size > 0) {
          if (!wasRunning) ownedPids = pids;
          try {
            await lastVoiceOverPhrase();
            return;
          } catch (error) {
            readinessError = error;
            if (/not authorized|not permitted|\(-1743\)/i.test(error.cause?.message ?? "")) throw error;
          }
        }
        await delay(350);
      }
      throw new Error("VoiceOver did not become ready in the visible macOS desktop session.", { cause: readinessError });
    },
    async stop() {
      const running = await runningVoiceOver();
      for (const pid of ownedPids) {
        if (running.has(pid)) await exec("/bin/kill", ["-TERM", pid], { timeout: 2000 });
      }
      ownedPids = new Set();
    },
    async clearSpokenPhraseLog() {
      previousPhrase = await currentVoiceOverPhrase();
      phrases = [];
      awaitingFirstPhrase = true;
    },
    async spokenPhraseLog() {
      const phrase = await currentVoiceOverPhrase();
      if (phrase && phrase !== previousPhrase) {
        phrases.push(phrase);
        awaitingFirstPhrase = false;
      }
      // The old phrase can remain readable while the application changes focus.
      if (!awaitingFirstPhrase) previousPhrase = phrase;
      return [...phrases];
    },
    async press(page, key) {
      // Browser key events move native accessibility focus without mutating the DOM.
      await page.keyboard.press(key);
    },
  };
}

export async function createReader(platform, macDriver) {
  if (platform === "darwin" && macDriver === "applescript") return appleScriptVoiceOver();
  if (!["darwin", "win32"].includes(platform)) {
    throw new Error("Native runs require a macOS or Windows desktop.");
  }
  const { voiceOver, nvda } = await import("@guidepup/guidepup");
  const reader = platform === "darwin" ? voiceOver : nvda;
  return {
    name: platform === "darwin" ? "voiceover" : "nvda",
    driver: "Guidepup",
    start: () => reader.start(),
    stop: () => reader.stop(),
    clearSpokenPhraseLog: () => reader.clearSpokenPhraseLog(),
    spokenPhraseLog: () => reader.spokenPhraseLog(),
    press: (_page, key, capture) => reader.press(key, { capture }),
  };
}
