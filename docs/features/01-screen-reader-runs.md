# Screen reader runs

How the auditor gets real speech out of VoiceOver and NVDA, the faster simulated lane, how its accuracy is measured against people, and how it decides when a screen reader has finished talking.

Back to the [feature index](README.md).

## 1. Real VoiceOver on Mac and NVDA on Windows in CI

**What it does.** A journey (a test case file such as `cases/candidates.json`) is pressed through key by key in Chromium while a real screen reader runs on the same desktop. What the reader says at each step is captured and checked against the expected name, role, state, and status message.

**How it is implemented**

- `createAuditSession()` in `src/audit.mjs` launches a headed Chromium with Playwright and asks `createReader()` in `src/screen-readers.mjs` for a reader for the current platform.
- **VoiceOver, default driver (AppleScript).** `appleScriptVoiceOver()` starts `VoiceOver.app` with `open -a`, waits up to 25 seconds until `osascript` can read `content of last phrase`, and stops only the VoiceOver process it started. VoiceOver has no speech event stream, so `spokenPhraseLog()` samples the last phrase and keeps each new one. The VoiceOver cursor is moved with `tell vo cursor to move right`, and its text and screen box are read in one AppleScript call (`cursorItem()`), which is what lets the reading-order check compare speech with layout.
- **VoiceOver, optional driver (Guidepup).** `--mac-driver guidepup` uses `@guidepup/guidepup` instead, which adds heading and landmark jumps that the AppleScript dictionary lacks.
- **NVDA.** On Windows the reader is always Guidepup's `nvda`, which gets speech as event batches. Guidepup joins one action's phrases with ". ", so `splitBatches()` keeps each part and the whole batch, and a match never spans two announcements.
- **Speech probe before every run.** `verifyCapture()` opens a tiny page with three uniquely worded buttons, presses Tab, and fails the run with a clear error if the reader does not announce the focused probe. A broken capture is reported as a runner error, not as an accessibility failure.
- **Key presses.** With the AppleScript VoiceOver driver, keys go to the page through Playwright (`page.keyboard.press`), which moves the browser's accessibility focus as a real key would. With Guidepup (NVDA, or VoiceOver with `--mac-driver guidepup`), keys go through `reader.press` as real input.
- **In CI**, the `native` job of `.github/workflows/deque-accessibility.yml` runs on `macos-15` and `windows-2025`. It runs `npx guidepup setup --ci` (three tries, because the macOS runner sometimes refuses the first attempt at its settings), installs NVDA with `npx guidepup install nvda` on Windows, runs `npm run verify:native` on the first machine of each reader (the sample journey with its deliberate failures, a read-through, and a video check), and then that machine's share of the suite with `npm run suite -- --shard`.

**What it uses.** Playwright 1.66 with Chromium, `@guidepup/guidepup` 0.41, `@guidepup/setup` 0.30, macOS `osascript`, GitHub-hosted macOS and Windows runners.

**Measured.** The latest `main` run of the audit workflow (Dec 20, 2026, after PR #8) passed on both readers. Speech accuracy is in section 3.

**Limitations**

- **The CI suite covers only the bundled sample.** `cases/suite.json` has two cases, and both run the candidate list in `fixtures/candidates.html`. Real sites are audited only when someone adds their own case files.
- **VoiceOver capture is sampling.** Reading only the last phrase every 125 ms can miss a short phrase spoken quickly, such as "Entering … table", or a group name spoken late (see [accuracy and limits](../guides/12-accuracy-and-limits.md)).
- **NVDA through Guidepup gives no screen positions**, so NVDA read-throughs compare text only, never layout.
- **One reader per machine.** Two readers on one desktop would mix their speech, so speech runs cannot be parallelised on one runner.
- **Chromium, not Safari.** Most VoiceOver users browse with Safari. The suite uses Chromium; only the accuracy run drives Safari (section 3).
- **No JAWS**, by choice for now. Main frame focus only; focus inside iframes is not followed by the journey checks.
- The runner needs a live, unlocked desktop session. On macOS the default driver needs VoiceOver's AppleScript setting and Automation permission for the launcher to control VoiceOver; Accessibility permission is needed only for Safari runs and the Guidepup driver. Hosted runners can be flaky at setup, hence the retries.

**Possible improvements**

- Add real-site journeys to `cases/suite.json` (or a second suite) so the native jobs test more than the sample page.
- Run the suite in Safari on macOS as well, reusing `src/safari.mjs`, which the accuracy run already uses.
- Use Guidepup's VoiceOver driver to get an event log where it works, and keep AppleScript sampling as the fallback.
- Follow focus into same-origin iframes in the journey checks.
- Add JAWS on a self-hosted Windows runner if it is ever in scope.

## 2. Virtual screen reader lane

**What it does.** Runs the same journeys and ARIA-AT scenarios with a simulated screen reader in a headless browser on Linux, so every pull request gets speech checks in a few minutes without a Mac or Windows machine.

**How it is implemented**

- `virtualReader()` in `src/virtual-reader.mjs` wraps `@guidepup/virtual-screen-reader`, which predicts speech from the page's accessibility tree.
- The package's browser build is an ES module. `browserBundle()` rewrites its final `export { … }` into `window.__guidepupVirtual = { … }`, and the result is injected with `page.addScriptTag`, so nothing is loaded from the network.
- It exposes the same interface as a real reader (`clearSpokenPhraseLog`, `spokenPhraseLog`, `press`, `cursorNext`), so `audit.mjs` and `aria-at.mjs` need no special path; `--reader virtual` selects it.
- **Key presses.** The key goes to the real browser, so native controls behave normally. When focus stays on the same control (for example Space on a checkbox), the reader would read stale state, because it reads the `checked` attribute and rebuilds only on DOM mutations. `press()` copies the `checked` property to the attribute for the control and its radio group, nudges a mutation on `<body>`, and re-reads the item with `previous()` then `next()`.
- **In CI**, the `virtual` job runs the suite on `ubuntu-latest`. The `merge` job then runs `src/compare-readers.mjs` between the virtual run and each real reader's run, so the report shows where the prediction differs from real speech. The accuracy workflow also scores the virtual reader against ARIA-AT human results for both NVDA and VoiceOver wording.

**What it uses.** `@guidepup/virtual-screen-reader` 0.33, Playwright with headless Chromium.

**Limitations**

- It is a prediction from the accessibility tree, not a real reader. Each real reader has its own quirks (verbosity, group names, hints) that the simulator does not reproduce.
- No screen positions, so no layout comparison.
- The checkbox and radio work-around in `press()` only covers those two control types; other controls whose state changes as a DOM property without a mutation can read stale.
- The repository does not record a measured agreement figure for the virtual reader yet, so how far to trust it on its own is not documented.

**Possible improvements**

- Save the virtual reader's ARIA-AT agreement in the guides next to the real readers' numbers, and add a threshold for it in `accuracy-thresholds.json`.
- Extend the state sync to `aria-pressed`, `aria-expanded`, `select` value, and range inputs.
- Use the virtual lane as a pre-filter: run real readers only on cases where the virtual run fails or differs from the last real run.

## 3. W3C ARIA-AT accuracy checks, with an NVDA vs VoiceOver diff

These are two separate mechanisms that answer different questions.

### 3a. Accuracy against people (ARIA-AT)

**What it does.** Measures how closely the auditor's speech capture and phrase checks agree with what people heard and judged in the W3C ARIA-AT project, for every Tab and Shift+Tab scenario that has a final human result.

**How it is implemented** (`src/aria-at.mjs`)

- `loadPlans()` reads the ARIA-AT test plans from a checkout of `w3c/aria-at`, pinned in CI to `ARIA_AT_REF` so numbers stay comparable. `parseCsv()` reads the command and assertion CSVs, and `effectivePriorities()` applies ARIA-AT's per-command priority exceptions (must, should, may, excluded).
- `fetchReports()` gets the human results from the ARIA-AT GraphQL API (`https://aria-at.w3.org/api/graphql`), and `humanResults()` indexes the recorded output and each assertion's verdict by scenario.
- `serveFolder()` serves the test pages locally. `runScenario()` opens a page, clicks its setup button, clears the speech log, presses Tab or Shift+Tab through the real reader, and `listen()` collects speech until it has been quiet for a second (at most 6 seconds).
- Safari runs go through `runSafariScenario()` and `src/safari.mjs`: Safari is opened and scripted with AppleScript, and keys are sent through System Events, because Playwright's WebKit is not Safari and `safaridriver` stops its session when a real key is pressed. `prepareSafari()` turns on "Allow JavaScript from Apple Events" and Tab-to-links first.
- Scoring: `recall()` is the share of human words also captured (VoiceOver hints such as "You are currently on…" are removed by `withoutHints()`), and `judgeAssertion()` decides each assertion with phrase rules (role words, state words, name text). It is applied to the human output and to the capture separately, so a bad judge and a bad capture can be told apart. `summarizeAccuracy()` and `markdownReport()` write the table; `belowThresholds()` fails the run below `accuracy-thresholds.json`.
- `--rejudge` re-scores a saved capture with the AI judge (`judgeWithAi()`), without a screen reader. CI does this in the `ai-judge` job with Ollama.
- CI: `.github/workflows/screen-reader-accuracy.yml` runs on pull requests that change `src/**` or the packages, every Monday, and on demand, on `macos-15` (VoiceOver, Chromium), `macos-26` (VoiceOver, Safari, matching ARIA-AT's own recordings), `windows-2025` (NVDA, Chromium), and Linux for the virtual reader.

**Measured** (Dec 19, 2026, must and should assertions only)

| Measure | NVDA, Chrome (91 scenarios) | VoiceOver, Chromium (83) | VoiceOver, Safari on macOS 26 (83) |
| --- | --- | --- | --- |
| Human words also captured | 100% | 94% | 97% |
| Phrase checks agree with the person, on the human output | 100% of 315 | 99% of 281 | 99% of 281 |
| Phrase checks agree with the person, on the capture | 100% of 315 | 97% of 281 | 99% of 281 |

The free AI judge (Ollama `qwen2.5:7b`) agreed on 94% of the 279 VoiceOver assertions the phrase checks also judged (91% of all 292 it judged). VoiceOver in Safari varied from 95.0% to 98.9% between runs on the same 281 assertions, so its CI floor is set lower.

**Limitations**

- Only Tab and Shift+Tab scenarios. Browse-mode, arrow-key, and VoiceOver cursor commands are not compared.
- Mode-switch and "can edit text" assertions are not judged by the phrase rules.
- Three VoiceOver assertions have human verdicts that contradict the human's own recorded output, which caps the possible agreement.
- In Chromium, VoiceOver omits some group names and says "collapsed" on menu buttons where Safari does not, so the Chromium score partly measures the browser.
- Depends on ARIA-AT's live API for human results; an API change breaks the run.

**Possible improvements**

- Add arrow-key and browse-mode (virtual cursor) scenarios, which is where many real bugs are.
- Cache the GraphQL results in the repository with the pinned ref, so a run does not depend on the API being up.
- Track the score per run as a history, like the report trend, to spot slow drift.

### 3b. NVDA vs VoiceOver diff

**What it does.** Lines up the same journey run on NVDA and on VoiceOver, step by step, and flags steps where one reader conveyed the name, role, state, value, or status message and the other did not. That usually points to ambiguous markup.

**How it is implemented.** `src/compare-readers.mjs`: `conveyed()` checks each 4.1.2.a (name, role, value) and 4.1.3.a (status message) check's announcements against the expected phrases with `containsPhrase()`, so each reader's own wording is accepted. `compareRuns()` pairs checks by checkpoint and step and lists the parts that differ. `crossReaderChecks()` turns them into `cross-reader-mismatch` findings, marked advisory. The CI `merge` job runs it after every full run, on the merged VoiceOver and NVDA reports, and again for the virtual reader against each real one.

**Limitations.** Compares only the two speech checkpoints, not focus order. A step is compared only when both readers captured something. Expected phrases come from the case file, so a difference outside them is not seen.

**Possible improvements.** Compare free-form speech with a normalised word diff as well, and add a short "likely cause" note per pattern (for example a role that only one reader maps).

## 4. Speech-settled waits

**What it does.** Each step listens only until the screen reader has spoken and then stayed quiet, instead of waiting a fixed time, so a step takes only as long as the reader talks.

**How it is implemented**

- `observe()` in `src/audit.mjs` polls the reader's phrase log every 125 ms and stops at the first of: the expected phrase matched, the timeout, or speech has started and then not changed for `quietMs`. It returns `settledEarly` when it stopped on silence without a match, which shows in the evidence.
- Defaults (`defaultTiming`): 1500 ms of quiet for a step, at least 2000 ms for a status-message step, a 6 s cap for speech (`--speech-ms`) and 9 s for status messages (`--status-ms`). `--quiet-ms 0` waits the full time.
- **Status messages** pass a `ready()` callback: a quiet stop counts only once the expected message is actually on the page (`statusOnPage()`), because a reader can say something else first, such as an echo or "Saving", and go quiet before the message appears. Speech heard after the message appears restarts the quiet timer.
- **Focus settles first.** `stableFocus()` in `src/focus.mjs` waits until the target has kept focus for `settleMs` (280 ms) within `focusMs` (2200 ms), so a step is not judged while focus is still moving.
- The ARIA-AT run has its own simpler `listen()` with 1 s of quiet and a 6 s cap.

**Limitations**

- A reader that pauses longer than the quiet time in the middle of one announcement gets cut off. The defaults were tuned on the CI runners, and slower machines may need a longer `--quiet-ms`.
- With VoiceOver sampling, "no change in the last phrase" is not the same as "silent": the same phrase spoken twice looks like silence.
- Fixed polling intervals (125 ms and 150 ms) bound how short a phrase can be and still be seen.

**Possible improvements**

- Learn the quiet time per reader and runner from earlier runs (for example the 95th percentile gap between phrases) instead of a fixed default.
- Use Guidepup's speech events where available so silence is observed, not inferred from sampling.
- Report how much time the early stops saved per run, to keep an eye on the trade-off.
