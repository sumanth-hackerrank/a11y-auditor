# Reports

What each run writes, and how the report parts are built: the HTML report and its Excel and JSON companions, suggested fixes, reasons and waivers, findings tied to shared page parts, the trend chart, the coverage map, and the run video.

Back to the [feature index](README.md).

## 1. Redesigned accessible HTML report, plus Excel and JSON

**What it does.** Every run writes three files side by side in `results/`: a single-file HTML report, an Excel workbook in Deque's column layout, and the JSON evidence. The HTML report is itself accessible and can also download everything else.

**How it is implemented**

- **HTML.** `writeHtmlReport()` in `src/reporting.mjs` builds one self-contained file: a skip link, a header with Download HTML, JSON, Excel, "Excel and screenshots" (ZIP), and Print buttons, a side panel with result filters (buttons with `aria-pressed`), a search box with a live count (`role="status"`), contents, then each run with its summary, steps, screenshots, focus order maps, findings grouped by checkpoint, and the coverage map. The evidence JSON is embedded in a `<script type="application/json">` and the script that drives filters and copy buttons is inline. A strict Content-Security-Policy allows nothing from the network: only inline styles and scripts, `data:` images, and the local video file. Each step's screenshot is framed green for a pass and red for a failure (`src/capture.mjs`, `src/png.mjs`).
- **Excel.** `writeViolations()` in `src/violations.mjs` uses `xlsx-populate` to write one row per finding with Deque's 22 columns (Rule ID, Description, Help, Impact, Selector, Summary, Source Code, Tags, Found By, Screenshot URL, Issue Type, and so on), set column widths, and UTC timestamps.
- **ZIP.** `evidenceBundle()` in `src/bundle.mjs` uses `jszip` to put the workbook and every step screenshot in one file, with the workbook's screenshot links pointing inside the ZIP.
- **JSON.** The run record itself (`writeJson()` in `src/files.mjs`), which every other report can be rebuilt from with `npm run report`.
- **Redaction.** `--redact-screenshots` pixelates screenshots inside the HTML and ZIP (and blurs the video), and any report built later from that evidence stays pixelated. `--private-evidence` (restricted mode) keeps no screenshots, maps, or video.
- **Shards.** `src/merge-reports.mjs` joins CI shards into one report per reader.
- **The report is tested for accessibility.** `test/verify-report-a11y.mjs` opens the reports made by the verification steps (and the two slide decks), runs axe-core on them, and runs the auditor's own keyboard pass; any violation fails CI.

**What it uses.** Plain HTML, CSS, and JavaScript with no framework, `xlsx-populate` 1.21, `jszip` 3.10.

**Limitations**

- The Excel file and the ZIP are embedded in the HTML as base64 `data:` links, so a report with many screenshots becomes a large file that is slow to open.
- The PNG files saved next to the report are not pixelated by `--redact-screenshots`; only the HTML and its download are. Share the HTML file on its own.
- Screenshots of failing steps can show personal data from the page unless the run uses redaction or private evidence.
- There is no hosted view; reports are downloaded from CI artifacts and opened locally.

**Possible improvements**

- Write the ZIP and workbook as separate files and link them, with the embedded copies as an option, to keep the HTML small.
- Publish the merged CI report to GitHub Pages (already offered as an option, waiting for a decision).
- Add a SARIF export so findings can show in GitHub code scanning.

## 2. Suggested fix for each finding, with reasons and waivers

**What it does.** Most findings carry a suggested fix: the element's code as it is now and the same code changed, with a Copy button. Where the fix can be tried, the auditor applies it and runs the rule again. Every finding also says why it got its result, and a team can waive a known finding until a date.

**How it is implemented**

- **Fixes.** `suggestFix()` in `src/fixes.mjs` reads the element's opening tag from the finding's source code (`startTag()`) and returns a fixed template per rule, filled in with what the auditor saw: a `<label for>` for an unnamed field, `aria-label` for an unnamed button or link, `alt` for an image, the visible label moved to the start of the name for label-in-name, a live region for silent messages, `aria-expanded` for silent disclosures, and so on. The same finding always gets the same fix. `addSuggestedFixes()` attaches them.
- **Checked fixes.** `verifyFixes()` takes up to 25 axe findings on rules in `checkableRules` (label, select-name, button-name, link-name, image-alt, input-image-alt, label-content-name-mismatch, tabindex), swaps the element for the fixed HTML in the live page, runs only that axe rule on it, and puts the element back. The report then says "Checked: the rule passes with this change" or "Checked: the rule still fails".
- **Self-test.** Where a practice page names the expected fix, the self-test also checks that the right fix was suggested ("Right fix suggested for N of M").
- **Reasons.** `explain()` and `addReasons()` in `src/verdicts.mjs` give every check one sentence on why it got its result, for example "Focus reached X and stayed there" or "expected X, but it was not observed".
- **Waivers.** `loadWaivers()` reads `a11y-waivers.json` (or `--waivers`), each with a rule, an optional selector and page pattern (with `*`), a reason, an owner, and an end date. The date must be a real `YYYY-MM-DD` or the run stops with an error. `applyWaivers()` marks matching failures and advisories as Waived, with the reason, owner, and date; after the date they count again, and the report lists the expired waiver.

**What it uses.** axe-core for checking fixes; no AI.

**Limitations**

- Templates use placeholder words ("What this field is for", "What the image shows") that a developer must replace; a fix that is pasted as is passes the rule but is not a real fix.
- Only eight axe rules can be checked by swapping the element; fixes for screen reader, keyboard, and sequence rules are not verified.
- A fix is per element; a fix in a shared component template is up to the developer to find.
- Waivers match by rule, selector, and page; a selector that changes in a redesign makes the waiver stop matching.

**Possible improvements**

- Fill placeholders from nearby text where it is clear (a label's neighbouring text, an image's file name only as a hint), marked as a guess.
- Verify keyboard and live-region fixes by injecting them and re-running the relevant pass on that element.
- Allow waivers by component as well as by selector.

## 3. Findings grouped by component

**What it does.** A finding inside a shared part of the page, such as the site header, the footer, a named navigation, a sidebar, a dialog, or a named form, says which part it is. When `auto` crawls a site, the same finding on several pages is reported once, with the list of pages that share it, so it is fixed once.

**How it is implemented**

- `componentOf()` in `src/discover.mjs` walks up from the finding's element to the nearest dialog, top-level `header` or `banner`, top-level `footer` or `contentinfo`, `nav`, `aside`, or a named form or search, and records a label such as `the navigation "Main"`.
- In `src/auto.mjs`, findings are keyed by rule, place, a stable selector, the source code, and the result. A repeat on another page is folded into the first finding's `pages` list and its duplicate step is removed. Several controls that open the same kind of dialog are folded the same way into `states`.
- The report shows "Part of the site header, shared by N pages: fix it once".

**Note on the wording in the feature list.** The report groups findings by checkpoint and labels each with its component; it is not a separate "by component" view.

**Limitations**

- Components are found by landmarks and dialogs only. A shared card or widget that is not a landmark is not recognised.
- The folding key uses the selector and source code, so a component whose markup differs slightly between pages (for example an active menu item) is not folded.

**Possible improvements**

- Add a "by component" view in the report next to the "by checkpoint" view.
- Recognise shared widgets by matching normalised markup across pages, not only landmarks.

## 4. Trend chart for each page

**What it does.** Shows, per journey, whether things are getting better or worse across runs: the checkpoint pass rate and the number of findings.

**How it is implemented** (`src/history.mjs`)

- `scoreOf()` records, per run, the time, case, role, reader, result, pass rate over the judged checkpoints, the number of failures and Needs review findings, and the count per checkpoint.
- `appendHistory()` adds the runs to a history file (`--history results/history.json`), keeping the last 200 entries. In CI, the `merge` job keeps one history file per reader in the Actions cache per branch, falling back to `main`.
- `trendChart()` draws an inline SVG of the last 30 runs of the same case, role, and reader: a solid line for pass rate and a dashed one for findings. The SVG has `role="img"` and an `aria-label` that says the change in words, there is a caption, and the numbers are in a table inside a `<details>`.

**What it uses.** Plain SVG, no chart library.

**Limitations**

- It needs at least two runs of the same journey, case, role, and reader before anything is drawn.
- The Actions cache expires after a week without use, so a quiet branch loses its history.
- It is per journey, not per page of a crawled site.

**Possible improvements**

- Store history as a committed file or a release asset, so it never expires.
- Add per-page history for `auto` runs, and mark the runs where a waiver started or ended.

## 5. Coverage map for every Deque checkpoint

**What it does.** Lists all 55 WCAG 2.2 level A and AA success criteria and says for each whether the auditor decides it fully, partly, or not at all, which rules check it, and which AI check helps. It is in `docs/coverage.md` and at the end of every HTML report.

**How it is implemented** (`src/coverage-map.mjs`)

- `criteria` holds each criterion's level, coverage (`full`, `partial`, `judgment`), and a sentence on how it is checked.
- The rules per criterion are read from the rule tables (axe tags, `speech-rules.mjs`, the sequence and keyboard rules), so the map cannot drift from the code.
- AI checks (`aiChecks`) show their measured agreement from `ai-agreement.json`, and a check counts as automated only at the bar in `judgment-thresholds.json`.
- `node src/coverage-map.mjs --output docs/coverage.md` writes the Markdown, and `test/coverage.test.mjs` fails if the committed file is out of date.

**Measured.** 6 criteria fully automated, 30 partly automated, 19 need judgment.

**Note on the wording in the feature list.** The map is organised by WCAG 2.2 success criteria, not by Deque checkpoint numbers. The Deque checkpoints each finding belongs to are shown on the findings themselves.

**Limitations**

- "Fully automated" means a scripted check decides the common failures and planted bugs or W3C cases prove it, not that every possible failure is caught.
- The coverage level is written by hand per criterion; only the rule lists are generated.
- A criterion with no finding is not a pass unless it is fully automated, which readers can misread.

**Possible improvements**

- Add a column with the Deque checkpoint numbers next to each criterion.
- Mark per report which criteria were actually exercised on that page (for example, no form means 3.3.x was not tested).

## 6. Run video with captions of what the reader said, fully configurable

**What it does.** Records a video of the page while each audit runs, with captions of what the screen reader said and a chapter per step, embedded in the report with "Watch at 0:12" buttons on each finding and step.

**How it is implemented** (`src/video.mjs`)

- `videoSettings()` reads `A11Y_VIDEO` (`off`, `failures`, `all`) or `--video`, `A11Y_VIDEO_SIZE` (`small` 640x360, `medium` 960x540, `large` 1280x720, or `WIDTHxHEIGHT` up to 1920x1080), `A11Y_VIDEO_FPS` (1 to 30), `A11Y_VIDEO_QUALITY` (10 to 100), and `A11Y_VIDEO_OVERLAYS` (`on`, `off`, `auto`). In CI these come from repository variables or the manual run inputs, defaulting to all runs at medium size.
- `startVideo()` uses Playwright's `page.screencast.start()` to write a WebM file. Step titles can be drawn on the video as chapter overlays; `auto` turns them off with a real screen reader, so the reader never reads them out. With redaction, a full-page blur overlay with no text is shown.
- Each finding and step records the time it happened (`videoAt`). `finishVideo()` deletes the video if only failures are kept and the run passed; otherwise `videoTracks()` builds caption cues from what was heard per step and chapter cues per step (or per phase for a page scan: markup, Tab order, keyboard checks, skip link, zoom), and writes them as `.captions.vtt` and `.chapters.vtt` beside the video, with the same tracks embedded in the report.
- With `--private-evidence` or a signed-in session, no video is recorded and the report says so.

**What it uses.** Playwright's screencast API, WebVTT.

**Limitations**

- Videos are the largest files a run makes, which is why they are off by default locally.
- In a page scan, the interaction check and keyboard explorer run in a separate window that is not recorded; the chapter says so.
- The whole run is recorded and then deleted for a passing run in `failures` mode, so recording time is spent either way.
- Captions show what the reader said per step, not word-by-word timing.
- The video shows the browser page only, not the screen reader's own caption panel or the rest of the desktop.

**Possible improvements**

- Record the interaction check and explorer windows too, as their own videos.
- Trim the video to the parts around failures in `failures` mode.
- Add an audio track from the real reader on macOS, where it can be captured, so people can hear the run.
