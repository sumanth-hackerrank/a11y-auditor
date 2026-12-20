<!-- Converted from: Session 09 – The Audit Plan & the Six New WCAG 2 2 409a50e0dca381219ecffe4dae918ecc.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 09 – The Audit Plan & the Six New WCAG 2.2 A/AA Success Criteria

> 💡 🎯 **What you will learn:**
>
> - How the team's **Q4 accessibility audit** is organised: scope, the per-page **Accessibility Report** sheet, the 57% automated / 43% manual split, and where each report link goes
>
> - What changed from WCAG 2.1 to **WCAG 2.2**, and why only **six** of the nine new criteria are in scope
>
> - How to test each new criterion on real pages: **2.4.11 Focus Not Obscured**, **2.5.7** **Dragging Movements**, **2.5.8 Target Size (Minimum)**, **3.2.6 Consistent Help**, **3.3.7 Redundant Entry**, **3.3.8 Accessible Authentication (Minimum)**
>
> - The exceptions that matter for each one, and when to "log it anyway"
>
> - The process change agreed at the end: **run a full-page scan yourself** before partial scans until the automation is ready
>
> 🎥 Source: `A11ySession09.mp4` · Duration 58:07 · Presenter: Sathwika (examples and questions from Vinuthana; questions from Priyanka)

**Before you start:** read 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) if WCAG, success criterion or "focus indicator" are new to you. Tool install steps are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). The full WCAG 2.2 A/AA matrix is in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>). The scanning workflow referenced here was taught in **Session 08**.

## 1. Session summary

The session has two halves. **First, the plan.** Sathwika walks through the Notion **Accessibility** **Audit Plan (Q4 2025)**. Scope: all Critical and Serious issues are identified by Q4 2025, and all identified issues are fixed by Q2 2026. Execution: automated axe scans give ~57%, manual testing with NVDA/VoiceOver covers the remaining ~43%, and the targets are WCAG 2.2 AA, Section 508 and EN 301 549. Remediation starts in January 2026. She then explains what

every **scrum owner** must do from today. Copy the template **"Accessibility Report for a** **Sample Page"**, which comes pre-filled: every axe-covered checkpoint already says *"Axe* *scanned and violations reported"*. Then list the page's hidden components in *Test coverage* *on URL Page*, scan and export, paste into *Exported Results*, and put the report link in the **HRW** **scope** sheet. All automated scans should be finished **by Friday**, and manual testing starts the following Monday. Vinuthana questions whether one spreadsheet per URL is practical for remediation. The agreement is that the per-page reports stay as the accurate source and a **master sheet** (per scrum) will be used for remediation. **Second, WCAG 2.2.** WCAG 2.2 (October 2023) added nine success criteria, six of them at A/AA. Sathwika demonstrates each one. **2.4.11 Focus Not Obscured**: a W3C example where a sticky cookie footer hides the focused link. **2.5.7 Dragging Movements**: the HackerRank whiteboard, compared with Google Maps' +/– buttons. **2.5.8 Target Size**: inspecting the login page's 22 × 22 "Remember me" checkbox and a 20 × 20 modal close icon, and why you must measure the *clickable area*, not the icon. **3.2.6 Consistent Help**: the candidate test's *Platform Help* link moves position. **3.3.8** **Accessible Authentication**: copy-paste into password fields, and transcription CAPTCHAs vs image CAPTCHAs. **3.3.7 Redundant Entry**: don't ask for the same data twice, e.g. "billing address same as shipping". The call ends with a process change: until the full-page automation report is ready, testers run a **Full Page Scan** themselves, export it, then do the partial scans.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **WCAG 2.2** | The current W3C version of the Web Content<br>Accessibility Guidelines (October 2023). It adds<br>9 SCs to 2.1 and removes 4.1.1 Parsing. | Target for the HackerRank<br>audit. |
| **Audit plan** | The written plan: scope, timeline, owners,<br>method, outcome. | Notion "Accessibility Audit Plan<br>Q4 2025". |
| **Scrum owner** | The QA accountable for one product area's<br>audit, including answering customers later. | Screen, Interviews, Library,<br>Codepair ... |
| **Accessibility**<br>**Report (per page)** | A Google Sheet copied from the template, one<br>per page/URL, holding the checklist, hidden-<br>component coverage and exported issues. | "Copy of Accessibility Report<br>for a Interviews". |
| **Master sheet** | A single sheet collecting all violations from all<br>scrums, used for remediation. | "Accessibility Master sheet – All<br>violations from all Scrums". |
| **Focus indicator** | The visible outline/highlight that shows which<br>element has keyboard focus. | Blue ring around a link. |
| **Obscured** | Covered by something else, so you can't see it. | A sticky footer sits over the<br>focused link. |
| **Sticky**<br>**header/footer** | A bar that stays fixed at the top/bottom of the<br>viewport while you scroll. | Cookie banner with Accept /<br>Reject. |
| **Dragging**<br>**movement** | Press, move while holding, release. Only the<br>start and end points matter. | Moving a Kanban card, resizing<br>a shape. |
| **Target size** | The size of the *clickable/tappable area* of a<br>control (not just the icon), in CSS pixels. | 24 × 24 px minimum for AA. |
| **Help mechanism** | Ways to get help: human contact details, a<br>contact form/chat, self-help (FAQ/help page),<br>automated chatbot. | HackerRank *Resource Center*,<br>*Platform Help* link. |
| **Cognitive function**<br>**test** | A task needing memory, transcription,<br>calculation or puzzle-solving. | Retyping a distorted-text<br>CAPTCHA; recalling a<br>password with paste blocked. |
| **CAPTCHA** | A test to tell humans from bots. | "I'm not a robot" + "select all<br>traffic lights". |
| **Redundant entry** | Asking the user to type information they already<br>gave earlier in the same process. | Re-entering the shipping<br>address as billing address. |
| **Section 508 / EN**<br>**301 549** | US federal and European accessibility<br>standards, covered in later sessions. | Rows already in the report<br>template ("TBD – in progress"). |

## 3. In-depth notes

### 3.1 The Q4 audit plan \[00:00\]

![Audit-plan scope and execution strategy](assets/session-09/s09-p04-img01.png)

> **AI image explanation (PDF page 4):** The plan lists its in-scope issue priorities and an execution strategy combining automated scans with manual testing. The visible table assigns scope, tools, methodology, and the expected reporting outcome.

The plan in one screen: what is in scope, which tools (axe DevTools for ~57%, NVDA/VoiceOver for the rest),

method (scrum QA owners, Section 508 + WCAG 2.2 + EN 301 549) and the expected outcome.

Key points of the plan as shown:

- **Scope.** *In scope:* identify all Critical and Serious issues by **Q4 2025**, and fix all identified issues by **Q2 2026**. *Out of scope:* identifying and fixing Medium and Low priority issues (for now).

- **Tools.** Automated scans with **axe DevTools** (~57% of testing). The remaining ~43% is manual with **NVDA**, **VoiceOver** and other assistive tools.

- **Methodology.** Scrum QA owners do comprehensive testing, combining axe-core automated scans and manual testing against **Section 508, WCAG 2.2 and EN 301 549**.

- **Outcome.** All serious and critical violations identified, documented in a detailed report, and communicated to stakeholders.

- **Remediation.** Developers start fixing from **January 2026** using the QA reports. QA owners validate the fixes.

- The **Resources and Related Documents** section links the sample report, the master sheet, the in-scope URL sheet and an RFC for the internal accessibility tracking dashboard.

**What's expected from today** `[00:20]` **:** every scrum owner starts the **automated checks**: full- page + partial-page scans, exports, reports. Sessions this week cover the rest of the standards, and **manual testing starts next week**. Progress is reviewed **daily**. Raise ETA risks early so people with fewer URLs can help other scrums. Final date in the plan: everything covered by the **17th**.

### 3.2 The per-page Accessibility Report template \[01:03\]

The template **"Accessibility Report for a Sample Page"** is shared with **viewer** access. **File** → **Make a copy** for each page. It has three tabs:

**Tab 1: "79 checklist (2.1 AA) + 2.2 AA, section 508, EN"**

![Sample report with automated and manual results](assets/session-09/s09-p05-img01.png)

> **AI image explanation (PDF page 5):** The report contains colour-coded result dropdowns, including automated findings, Pass, and Fail across text alternatives and media checkpoints. The distinction shows that a checklist can record different kinds of testing work.

Purple = covered by axe and pre-filled. Green/red/grey = manual results (Pass / Fail / Not Applicable) to fill in

from next week. Here the sample shows how a finished sheet looks.

- **Purple** rows ("Axe scanned and violations reported") are the checkpoints axe DevTools can detect. In your copy they are **already filled**.

- The other rows are **manual**. You will set **Pass / Fail / Not Applicable / Not a blocker** after manual testing. For now leave them empty.

- Below the original 79, the template adds **WCAG 2.2 AA (6 rows)**, **Section 508** and **EN** **standards** sections (marked "TBD – in progress").

![Additional WCAG 2.2 checklist rows](assets/session-09/s09-p06-img01.png)

> **AI image explanation (PDF page 6):** Below the original checklist, a new section lists focus obscuration, dragging, target size, consistent help, redundant entry, and authentication checks. A separate Section 508 area follows, showing how the report was being extended.

The six new WCAG 2.2 A/AA rows. Each name links to the official W3C page (the team no longer has access to

Deque's dashboard links).

**Tab 2: "Test coverage on URL Page"**

![Coverage sheet with separate automated and manual statuses](assets/session-09/s09-p07-img01.png)

> **AI image explanation (PDF page 7):** Each page or hidden component has independent status columns for automated and manual checks. Some entries have no automated issues but manual testing still to do, illustrating why the two statuses must remain separate.

Each hidden component gets two statuses: the automated one now ("Scanned and issues found" / "No issues

found") and the manual one later ("Manual Testing – To do / Done").

**Tab 3: "Exported Results"**: paste the CSV rows from the axe exports (see **Session 08**).

**When the automated part is done** (hidden components listed, statuses set, exports pasted), the page has its **57% coverage**. Paste the report's link into the **"Accessibility Report Link"** column of the **HRW scope** sheet, on that page's row in your scrum's tab. Example: Interviews has 33 URLs → 33 report sheets by end of week. Estimated effort: about 10–30 minutes per page (Library has ~10 hidden components; Sathwika estimates ~15 minutes).

> 💡 💡 **Discussion** `[08:30]` **: one sheet per URL vs one big sheet.** Vinuthana's concern:
>
> sharing 60 separate spreadsheets with a scrum for remediation doesn't scale, and adding a new feature's results means finding the right sheet. The outcome: **per-URL** **reports stay as the accurate, well-maintained record** (easy to update when a feature changes one page). **Remediation will run from a master sheet** organised by scrum, with edit access for everyone, possibly replaced later by a Deque or internal dashboard. Collecting data into the master sheet should become automated rather than manual. That was taken offline.

> 💡 ⚠ **Note:** while reviewing a checkpoint in the axe Auditor you may see **"1.1.1.e**
>
> **Alternative Text (CSS Images) – THIS CHECKPOINT HAS BEEN DEPRECATED"**. Deque folded it into other 1.1.1 checkpoints. Meaningful CSS background images still need a text alternative under SC 1.1.1. You just log them under the remaining 1.1.1 checkpoint.

### 3.3 Manual checkpoints and recordings \[12:55\]

For each **non-purple** row, click the link, read the **Overview** and testing method, and use the earlier session recordings (they show each one on HackerRank pages). Ask Sathwika when unclear. After the original 79, test the six WCAG 2.2 rows.

### 3.4 What's new in WCAG 2.2 \[14:24\]

- WCAG 2.2 was published in **October 2023** and adds **nine** success criteria: **six at A/AA** plus three at AAA. The team targets **AA** (which includes A), so AAA is ignored.

- Learning these six means you cover everything new in 2.2 AA.

| SC | Name | Level | One-line rule |
| --- | --- | --- | --- |
| 2.4.11 | Focus Not Obscured (Minimum) | AA | A focused element is not<br>*entirely* hidden by author<br>content (sticky bars, banners). |
| 2.5.7 | Dragging Movements | AA | Anything done by dragging can<br>also be done with single<br>clicks/taps. |
| 2.5.8 | Target Size (Minimum) | AA | Targets are at least 24 × 24<br>CSS px, or spaced so that 24<br>px circles don't overlap. |
| 3.2.6 | Consistent Help | A | Help mechanisms repeated<br>across pages appear in the<br>same relative order. |
| 3.3.7 | Redundant Entry | A | Information already entered in<br>a process is auto-filled or<br>selectable. |
| 3.3.8 | Accessible Authentication<br>(Minimum) | AA | No cognitive function test to<br>log in unless there's an<br>alternative or assistance. |
| *2.4.12, 2.4.13,*<br>*3.3.9* | *Focus Not Obscured (Enhanced),*<br>*Focus Appearance, Accessible*<br>*Authentication (Enhanced)* | *AAA* | *Out of scope.* |

> 💡 ⚠ **Note:** WCAG 2.2 also **removed 4.1.1 Parsing**. If the team's 79-checkpoint list still
>
> contains a "Parsing" row, mark it Not Applicable for a 2.2 audit (it remains in 2.1- based contracts). axe also dropped its parsing rules.

### 3.5 SC 2.4.11 Focus Not Obscured (Minimum), Level AA \[15:28\]

**Rule:** *When a user interface component receives keyboard focus, the component is not* *entirely hidden due to author-created content.*

Up to WCAG 2.1 you checked that a focus indicator **exists** (2.4.7 Focus Visible). 2.2 adds that the focused element must also not be **hidden behind** a sticky header, sticky footer, cookie banner, chat widget or non-modal panel.

**Demo 1 (HackerRank Library)** `[16:37]` **:** while tabbing backwards with `Shift + Tab` , the focus should never land on an element that is under the top header with the page failing to scroll it into view. The page should scroll so the focused element is visible.

**Demo 2 (W3C failure example, shared by Vinuthana)** `[17:46]` **:** a page with a **sticky footer** (Accept / Reject cookie bar). Tabbing from *gratitude* → *kindness* → *Example 1* is fine, but *Example 2* gets focus **behind the footer**. You have to scroll to see it. That's a **fail**.

![Sticky footer beside focused example links](assets/session-09/s09-p09-img01.png)

> **AI image explanation (PDF page 9):** The W3C demonstration page contains links above a large sticky footer with Accept and Reject buttons. A visible focus rectangle on Example 2 provides context for checking whether sticky content obscures focused elements.

The sticky footer (Accept/Reject) covers the bottom of the viewport. When focus moves to a link under it, the

user can't see where they are.

![Another focus position near a sticky footer](assets/session-09/s09-p10-img01.png)

> **AI image explanation (PDF page 10):** The focused “kindness” link appears above the fixed footer, while lower page content approaches the footer boundary. It illustrates following focus through a page with persistent content covering part of the viewport.

Tab, tab, tab... focus goes under the footer and disappears from view. That is the 2.4.11 failure.

![W3C failure procedure for obscured focus](assets/session-09/s09-p10-img02.png)

> **AI image explanation (PDF page 10):** The failure example describes sticky headers or footers completely covering focused elements. Its test procedure asks the tester to tab forwards and backwards and check whether focused controls become completely obscured.

The W3C test procedure: Tab forwards and backwards through the page and check that no focused element is

completely obscured by other content.

**Exception explained in the session** `[19:42]` **:** if *you* open something (a modal, a drop-down) and it covers the element that had focus, that's not a failure. Test how focus behaves **by** **default** on the page.

> 💡 ⚠ **Note (precision on the exception):** WCAG says content opened by the user that
>
> can be dismissed without moving focus (e.g. a non-modal panel closed with Esc) is not counted. A **modal dialog** should take focus itself, so focus is no longer behind it. Also note the "Minimum" level fails only when the focused element is **entirely** hidden. *Partly* hidden passes at AA (it fails 2.4.12 AAA). Typical fixes: CSS `scroll-` `padding-top` / `scroll-padding-bottom` equal to the sticky bar height, or not making the bar sticky.

**Q (Priyanka)** `[20:40]` **: when a pop-up opens, where should focus go?** Into the newly opened content (here, the modal's close icon was focused, which is correct). When it closes, focus must **return to the control that opened it**. On the Library page it didn't, which is a separate bug under **2.4.3 Focus Order**.

**How to test 2.4.11:**

1. Find pages with sticky headers/footers, cookie banners, chat bubbles, toasts, side panels.

2. `Tab` through the whole page, then `Shift + Tab` back up, at 100% zoom and again at 200% zoom (more likely to overlap).

3. At every stop, is at least part of the focused element visible? If it's completely covered → **Fail**.

**Bug example:** *"\[Library\] Focused question card is completely hidden behind the sticky top* *navigation when tabbing backwards – WCAG 2.4.11 (AA)".*

### 3.6 SC 2.5.7 Dragging Movements, Level AA \[22:19\]

**Rule:** *All functionality that uses a dragging movement can be achieved by a single pointer* *without dragging, unless dragging is essential or the functionality is determined by the user* *agent.*

![Selected whiteboard shape with resize handles](assets/session-09/s09-p12-img01.png)

> **AI image explanation (PDF page 12):** A diamond is selected on the whiteboard, with bounding-box handles and a styling panel. It supplies an interaction example for evaluating dragging and alternatives for manipulating an object.

The whiteboard: creating, resizing and moving shapes all rely on dragging. There must be another way

(buttons, inputs, menus).

- **HackerRank example:** in the **whiteboard**, drawing a circle and expanding or shrinking it is a dragging action. There must be no **dependency** on dragging: the same result must be possible with other controls, e.g. click to place a default-size shape, then use width/height fields or +/− buttons.

- **Good pattern** `[23:35]` **: Google Maps** lets you pinch or drag to zoom and pan, but also gives **+ / − buttons**.

![Map interface used as a dragging example](assets/session-09/s09-p13-img01.png)

> **AI image explanation (PDF page 13):** A satellite map centred on Bengaluru is displayed, with part of the interface obscured by dark blocks in the source image. It is used as an example of content that users commonly pan by dragging.

Google Maps: pinch/drag gestures have button alternatives (zoom + / −), so no dragging is required. (Webcam

area blanked for privacy.)

![WCAG Dragging Movements and Target Size sections](assets/session-09/s09-p13-img02.png)

> **AI image explanation (PDF page 13):** The WCAG page shows 2.5.7 Dragging Movements at Level AA and the beginning of 2.5.8 Target Size (Minimum). The visible dragging text calls for a single-pointer method without dragging, subject to the listed exceptions.

The normative text. The note: dragging done by the browser or assistive technology (e.g. selecting text) is not

in scope.

**How the team marks it:** if there's no dragging on the page → **Not Applicable**. If there is, check for a non-drag alternative → **Pass** or **Fail**. **Exceptions discussion** `[25:01]` **:** Vinuthana asked about cases like moving a Jira/Linear card between columns. The team decision: **don't try to judge exceptions yourself**. Every SC has many exceptions. If dragging is the only way, **log it**. Developers decide whether it's fixable or an exception. (Deque did the same.)

> 💡 ⚠ **Note:** Kanban-style drag-and-drop is **not** an exception. It is the textbook case
>
> 2.5.7 targets. Jira, Trello and Linear provide a "Move to…" menu or a status drop- down as the single-pointer alternative. The "essential" exception is rare (e.g. a signature pad, or a free-hand drawing tool where the path itself is the content). Also: **keyboard support does not satisfy 2.5.7**. It must work with a single pointer (click/tap) without dragging. Keyboard support is separately required by 2.1.1.

**Bug example:** *"\[Whiteboard\] Shapes can only be resized by dragging their handles; no* *single-pointer alternative (e.g. size inputs) – WCAG 2.5.7 (AA)".*

### 3.7 SC 2.5.8 Target Size (Minimum), Level AA \[27:19\]

**Rule:** *The size of the target for pointer inputs is at least 24 × 24 CSS pixels, except where:* (1) **Spacing**: an undersized target has enough space that a 24 px-diameter circle centred on it doesn't intersect another target or that target's circle; (2) **Equivalent**: the same function is available through another control that meets the size; (3) **Inline**: the target is in a sentence or its size is constrained by line height; (4) **User agent**: the size is set by the browser and not modified; (5) **Essential**.

**Applies only to interactive elements** (buttons, links, checkboxes, filter icons, close icons). Plain text such as "or" or a search *placeholder* is not a target.

**Demo on the HackerRank login page** `[27:52]` **:** use the DevTools **Inspect** arrow ( `Ctrl/Cmd +` `Shift + C` ) and hover each control. The tooltip shows its size:

![Measuring the Remember me checkbox target](assets/session-09/s09-p15-img01.png)

> **AI image explanation (PDF page 15):** Chrome’s inspection tooltip identifies the Remember me control as a checkbox and shows a 22 × 22 box. This is a concrete measurement used in the target-size discussion; target spacing and exceptions still need separate evaluation.

The "Remember me" checkbox measures 22 × 22, under 24 × 24. The email input (326 × 40) and Next button

(326 × 48) are fine.

![Inspecting the login email-field container](assets/session-09/s09-p16-img01.png)

> **AI image explanation (PDF page 16):** The highlighted email-field wrapper has a 326.19 × 68 bounding box and is identified as generic by the inspection tooltip. The example shows why testers must distinguish a visible container from the actual interactive target.

Hover each interactive control with the Inspect tool and read the width × height in the tooltip.

- **Both** dimensions must be ≥ 24. 22 × 25 still fails.

- **Fix:** developers don't need to enlarge the icon. They can enlarge the **clickable area** with padding, like close icons that use a larger circular hit area.

- **QA's job:** inspect anything that looks small and log any target under 24 × 24. Large buttons can be skipped. A filter icon measured 36 × 36: pass.

**The close-icon debate** `[30:40]` **:** a modal close "×" measured **20 × 20**. Vinuthana pointed out the surrounding padding might make the clickable area bigger. Sathwika then showed how to find the **real target**. Move the cursor slowly: where it changes to the hand/pointer and the hover highlight appears is the clickable area. Inspect the element that owns that area (the `button` , not the inner `svg` ). The button measured **24 × 24**, so it was **not a violation**.

![Inspecting a modal’s close icon dimensions](assets/session-09/s09-p17-img01.png)

> **AI image explanation (PDF page 17):** A question-preview modal is open and DevTools highlights its close icon, displaying a 20 × 20 box. This is another example for comparing the icon’s dimensions with the control’s actual target and spacing.

Measuring the `svg` icon (20 × 20) is a trap. Measure the clickable parent `button` , which here was 24 × 24.

> 💡 ⚠ **Note (the spacing exception):** a 22 × 22 checkbox can still **pass** if no other
>
> target is within its 24 px circle. "Remember me" sits alone on its row, and its `<label>` is usually also clickable, which can enlarge the effective target. Be careful with labels: a target is the *clickable region*. If the label is associated ( `<label for>` ), clicking it toggles the checkbox, but WCAG measures each target separately, so the safest test is the circle-overlap check. When unsure, **log it with the measurement** and let the team decide, as the session recommends. Tools: Accessibility Insights for Web has a target-size visualisation, and axe has a `target-size` rule (seen in Session 08 exports: "All touch targets must be 24px large, or leave sufficient space").

**Bug example:** *"\[Login\] 'Remember me' checkbox target is 22×22 px; adjacent targets within* *24 px spacing – WCAG 2.5.8 (AA)". Fix:* `min-width/min-height: 24px` *or padding on the clickable* *element.*

### 3.8 SC 3.2.6 Consistent Help, Level A \[33:27\]

**Rule:** *If a web page contains any of these help mechanisms, and they are repeated on* *multiple pages within a set of web pages, they occur in the* ***same order relative to other page*** ***content****, unless a change is initiated by the user:* human contact details; human contact mechanism (chat, form); self-help option (FAQ, help centre); a fully automated contact mechanism (chatbot).

- On HackerRank, the main help mechanism today is the **Resource Center / HackerRank** **support** widget. It's consistent across pages, so it **passes**. If a team adds a chatbot (e.g. in Interviews), check its position on every page of that product.

- **Vinuthana's example** `[35:39]` **:** on the **candidate test** login/details page, **Platform Help** is at the **bottom-left**. After clicking *Start test*, the help moves to the **top-right**. Is that a violation?

![Candidate onboarding form](assets/session-09/s09-p18-img01.png)

> **AI image explanation (PDF page 18):** A dark candidate form asks for full name, work experience, and consent confirmations, with Back and Continue controls. It provides a multi-step process in which repeated entry and available help can be examined.

Before the test starts, Platform Help is in the bottom-left footer. Inside the test it moves to the top-right, which

is a possible 3.2.6 issue. (Personal email blanked.)

- Sathwika wasn't sure whether *links* count as a "mechanism" and said she'd confirm. The team rule: **if in doubt, log it**. Sathwika or developers will review validity later.

> 💡 ⚠ **Note (answering the open question):** yes, links count. A "Help", "Contact us" or
>
> FAQ **link** is a *self-help option* or *human contact details* under 3.2.6. Two precisions: (1) the SC is about **relative order** in the content (e.g. "help link comes after the main

> content and before the footer links"), not pixel position. Moving it from footer to header changes the relative order, so it is a likely failure **if the pages are part of the** **same set** (the candidate test flow). (2) 3.2.6 does **not** require help to exist; it only requires consistency where help is offered. Log it as *"Platform Help link changes* *relative position between test landing and test-taking pages"* and reference the W3C Understanding document.

### 3.9 SC 3.3.8 Accessible Authentication (Minimum), Level AA \[38:16\]

**Rule:** *A cognitive function test (such as remembering a password or solving a puzzle) is not* *required for any step in an authentication process unless that step provides at least one of:* an **alternative** method without a cognitive test; a **mechanism** to help (e.g. password manager, copy-paste); **object recognition** (e.g. "select all images with traffic lights"); **personal content** recognition (e.g. pick the photo you uploaded).

![Login form with alternative sign-in options](assets/session-09/s09-p19-img01.png)

> **AI image explanation (PDF page 19):** The login form offers an email field, Remember me, Next, and sign-in through Google or Microsoft. It supplies the example used to discuss authentication methods and the assistance available to users.

HackerRank login: copy-paste works in the email and password fields, and SSO options exist, so 3.3.8 passes.

What to check, as Sathwika summarised `[40:44]` :

1. **No memorising forced.** Users must be able to **paste** into username/password/OTP fields, or let a **password manager** fill them. On HackerRank login, **copy-paste works** → pass.

2. **No transcription CAPTCHAs.** "Type the distorted letters" tests cognitive ability and fails. Image-selection CAPTCHAs ("click all vehicles") are **allowed** at this level, because WCAG classes them as object recognition.

![WCAG Redundant Entry and Accessible Authentication text](assets/session-09/s09-p20-img01.png)

> **AI image explanation (PDF page 20):** The standard shows the Redundant Entry criterion’s auto-population/selection options and exceptions, followed by Accessible Authentication (Minimum). The visible authentication text addresses cognitive-function tests and alternatives or assistance.

The two process-related criteria side by side in the spec: 3.3.7 Redundant Entry and 3.3.8 Accessible

Authentication (Minimum).

> 💡 ⚠ **Note (more checks a senior tester adds):**
>
> - Fields must have correct `autocomplete` ( `username` , `current-password` , `one-time-code` ) so password managers can fill them. That's also 1.3.5.
>
> - **Don't block paste** with `onpaste="return false"` . That is a classic fail.
>
> - **OTP / email codes:** copying a code from an email or SMS and pasting it is fine. Requiring users to type a code *from memory* across devices without paste is not.

> - **Splitting the password over several boxes** (e.g. "enter the 2nd, 5th and 7th characters") is a cognitive function test → fail unless a mechanism helps.
>
> - Object-recognition CAPTCHAs pass at AA but fail at **AAA** (3.3.9). They are still hard for blind users, so an audio alternative remains good practice.

**Bug example:** *"\[Sign-up\] Distorted-text CAPTCHA with no alternative method – WCAG 3.3.8* *(AA)".*

### 3.10 SC 3.3.7 Redundant Entry, Level A \[41:41\]

Vinuthana noticed "target size" was listed twice in the sheet, and the missing row was **3.3.7** **Redundant Entry**. Sathwika then covered it.

**Rule:** *Information previously entered by or provided to the user that is required to be entered* *again* ***in the same process*** *is either auto-populated or available for the user to select.* Exceptions: re-entering is **essential** (e.g. a memory game), required for **security** (e.g. "confirm new password"), or the earlier information is **no longer valid**.

- **Example:** in a **billing/checkout** flow that asks for current and permanent address, don't make users type the same address twice. Provide **"Same as current address"** (a checkbox that auto-fills) or a selectable saved address.

- In any multi-step flow, the user shouldn't be forced to enter the same details again.

**How to test:**

1. Walk through every multi-step process (sign-up, checkout/billing, creating a test or job in several steps, candidate registration, support forms).

2. Note each piece of data you enter. Is any of it asked for **again** later in the same process?

3. If yes: is it pre-filled, selectable (drop-down of earlier values), or covered by an exception? Otherwise → **Fail**.

> 💡 💡 **Tip:** "Confirm password" fields are allowed (security exception). "Confirm email"
>
> fields are **not** covered by the security exception, so a pre-filled or pasteable value is expected. Many audits flag them as best practice.

**Bug example:** *"\[Billing checkout\] Permanent address must be retyped although identical to* *current address entered on the previous step; no 'same as' option – WCAG 3.3.7 (A)".*

### 3.11 Coverage claim and next sessions \[43:58\]

Sathwika's view: getting everything up to WCAG 2.2 AA right gives about **95% of the** **coverage** for international standards. **Section 508** and **EN 301 549** each add perhaps 5–10% and will be covered in the next calls.

> 💡 ⚠ **Note:** this is a rough, practical estimate. For web content, Section 508 maps to
>
> WCAG 2.0 A/AA and EN 301 549 v3.2.1 maps to WCAG 2.1 A/AA. Both also add requirements outside WCAG (e.g. EN 301 549 chapter 11 for software, chapter 12 for documentation and support services, Section 508 requirements for authoring tools and support documentation). So the extra effort is mostly about those additional clauses, not more web checks.

### 3.12 Accountability and the process change \[45:00\]

- **Scrum owners are accountable.** If a customer later asks "why are there so many issues on the Library page?", the scrum owner answers (developers answer why something wasn't fixed, e.g. third-party).

- **For this week:** fill your scrum pages' report links (column D of the scope sheet), plus *Test* *coverage on URL Page* and *Exported Results*. **Automated (axe DevTools) only. Manual** **testing starts next Monday.**

- **Process change** `[47:57]–[54:10]` **:** Vinuthana pointed out that the automated full-page report wasn't ready yet. Some products (e.g. Codepair question types, candidate-site steps where the URL stays the same but 90% of the page changes) need custom automation flows, and the flow-based report format isn't working yet. So the team agreed that, until the automation report is ready, the order is:

    1. **Full Page Scan** in axe DevTools on the page → **Export CSV** → paste into *Exported* *Results*.

    2. Then **Partial Page Scans** for each hidden component (as in Session 08).

- **Pacing** `[55:52]` **:** Priyanka asked whether Friday could be extended. The deadline stays tight so manual testing can start on Monday. Try **5–10 pages today** to measure the real effort, delegate within the scrum (e.g. to Avinash), and report early if it won't fit. Sathwika offered to take 30–40% of URLs if needed.

## 4. Tools shown in this session

| Tool | What it is | Where in the<br>video | How to install / use |
| --- | --- | --- | --- |
| **Chrome**<br>**DevTools:**<br>**Inspect**<br>**element tooltip** | Built-in.<br>Hovering with<br>the inspect<br>arrow shows<br>tag, **size (W ×**<br>**H)**, colour<br>contrast,<br>accessible<br>**Name**, **Role**,<br>*Keyboard-*<br>*focusable*. | Target size<br>`[27:52]` –<br>`[32:47]` | No install. `F12` / `Cmd + Option + I` → click the<br>arrow icon (or `Ctrl/Cmd + Shift + C` ) → hover.<br>🎥 Measure the clickable parent, not the inner<br>icon. |
| **axe DevTools**<br>**(Pro)** | Automated<br>scanner. | Discussed for<br>the full + partial<br>scans process<br>`[47:57]` | See 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) and<br>**Session 08**. |
| **W3C WCAG**<br>**2.2 spec &**<br>**Understanding**<br>**docs** | Official text,<br>examples and<br>test<br>procedures. | 2.4.11 examples<br>`[17:46]` , 2.5.7<br>`[22:19]` , 3.2.6<br>definitions<br>`[36:16]` ,<br>3.3.7/3.3.8 | [https://www.w3.org/TR/WCAG22/](<https://www.w3.org/TR/WCAG22/>) and<br>[https://www.w3.org/WAI/WCAG22/Understanding/](<https://www.w3.org/WAI/WCAG22/Understanding/>)<br>(General) |
| **W3C failure**<br>**example:**<br>**sticky footer** | Demo page<br>where a sticky<br>footer hides<br>focus. | `[17:46]` | Linked from *Understanding 2.4.11 → Examples*<br>(failure technique F110). (General) |
| **Google Maps** | Example of<br>gesture +<br>button<br>alternatives. | `[23:35]` | [https://www.google.com/maps](<https://www.google.com/maps>) |
| **Notion audit**<br>**plan, Google**<br>**Sheets (report**<br>**template, HRW**<br>**scope, master**<br>**sheet)** | Team process<br>docs. | `[00:00]` –<br>`[12:45]` | Internal. Ask your lead for access. Make a copy of<br>the template for each page. |
| **Keyboard (Tab**<br>**/ Shift + Tab)** | The main "tool"<br>for 2.4.11. | `[16:37]` ,<br>`[18:31]` | See ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>). |

Optional general tools for these SCs (not in the video): **Accessibility Insights for Web** (FastPass + target size visual helper), **NVDA/VoiceOver** to confirm focus behaviour in

modals, and a **24 px target-size bookmarklet/overlay**. Install steps in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>).

## 5. How to test it yourself – step-by-step checklist

**Report setup**

Copy the report template for the page; rename it with the page name.

Full Page Scan → export CSV → paste into *Exported Results* (until automation is ready).

List hidden components in *Test coverage on URL Page*; partial-scan each; set "Status for Automated checks".

Paste the report link into the HRW scope sheet.

**WCAG 2.2 A/AA**

**2.4.11:** Tab and Shift+Tab through the whole page at 100% and 200% zoom; no focused element is completely hidden by sticky or overlay content.

**2.5.7:** list every drag interaction (reorder, resize, sliders, drag-to-upload, whiteboard); each has a click/tap-only alternative.

**2.5.8:** inspect small controls (icons, checkboxes, close buttons, pagination, chips); clickable area ≥ 24 × 24 or the spacing exception applies.

**3.2.6:** note where help/contact/FAQ/chat appears on each page of a flow; same relative order everywhere.

**3.3.7:** walk each multi-step process; nothing asked twice without auto-fill/selection (security exceptions aside).

**3.3.8:** paste works in login fields; password managers can fill them ( `autocomplete` ); no text- transcription CAPTCHA or memory/calculation test without an alternative.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Focused link hidden under<br>sticky cookie footer | 2.4.11 (AA) | High | `[Home] Keyboard focus on footer`<br>`links is completely hidden behind`<br>`sticky cookie banner` |
| Focus hidden under sticky<br>top navigation on<br>Shift+Tab | 2.4.11 (AA) | Medium | `[Library] Focused element obscured`<br>`by sticky header when tabbing`<br>`backwards` |
| Focus not returned to<br>trigger after closing modal | 2.4.3 (A) | Medium | `[Library] Closing question preview`<br>`modal sends focus to page top`<br>`instead of the card` |
| Resize/move shapes only<br>by dragging | 2.5.7 (AA) | High | `[Whiteboard] No single-pointer`<br>`alternative to drag for`<br>`moving/resizing shapes` |
| Reorder questions only by<br>drag-and-drop | 2.5.7 (AA) | High | `[Test builder] Question order can`<br>`only be changed by dragging` |
| 22×22 checkbox next to<br>other targets | 2.5.8 (AA) | Medium | `[Login] 'Remember me' checkbox`<br>`target 22×22 px` |
| 16×16 icon buttons tightly<br>packed | 2.5.8 (AA) | Medium | `[Candidate list] Row action icons`<br>`16×16 px with 4 px spacing` |
| Help link changes relative<br>position in a flow | 3.2.6 (A) | Low/Medium | `[Candidate test] 'Platform Help'`<br>`moves from footer to header after`<br>`starting the test` |
| Same address requested<br>twice in checkout | 3.3.7 (A) | Medium | `[Billing] Permanent address must be`<br>`re-entered; no 'same as current'`<br>`option` |
| Paste blocked in password<br>field | 3.3.8 (AA) | High | `[Login] Paste disabled in password`<br>`field; password managers cannot`<br>`fill` |
| Distorted-text CAPTCHA | 3.3.8 (AA) | High | `[Sign-up] Text-transcription`<br>`CAPTCHA with no alternative` |

**Report template reminders:** URL, steps (including the exact Tab sequence for focus bugs), Actual vs Expected, SC + level, measurement evidence (e.g. "Inspect tooltip: 22 × 22"), screenshot or GIF, user impact ("keyboard users lose track of focus"), and a suggested fix ( `scroll-padding-bottom: 80px;` , `min-width: 24px; min-height: 24px;` , "Add 'Same as billing' checkbox", "Remove `onpaste` blocker; add `autocomplete="current-password"` "). See 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) for the full template.

## 7. Interview / revision questions

1. **How many SCs did WCAG 2.2 add, and how many are A/AA?** Nine: six at A/AA, three at AAA. It also removed 4.1.1 Parsing.

2. **What's the difference between 2.4.7 Focus Visible and 2.4.11 Focus Not Obscured** **(Minimum)?** 2.4.7: a focus indicator exists. 2.4.11: the focused element isn't completely hidden by author content such as sticky bars.

3. **Does a partly hidden focused element fail 2.4.11?** No, only *entirely* hidden fails at AA. Partly hidden fails 2.4.12 (AAA).

4. **Does keyboard support satisfy 2.5.7 Dragging Movements?** No. A single-pointer (click/tap) alternative is required. Keyboard is covered by 2.1.1.

5. **What's the minimum target size in 2.5.8, and name two exceptions.** 24 × 24 CSS px. Exceptions: spacing (24 px circles don't overlap), equivalent control, inline text links, user- agent default, essential.

6. **When measuring target size, what should you inspect?** The clickable element and its hit area (e.g. the `button` with padding), not the inner icon/ `svg` .

7. **Does 3.2.6 require every page to have a help link?** No. It requires help mechanisms that are present on multiple pages to be in the same relative order.

8. **Is "Confirm password" a 3.3.7 failure?** No, it falls under the security exception.

9. **Is "select all traffic lights" CAPTCHA allowed under 3.3.8?** Yes, it's object recognition, allowed at AA. Text-transcription CAPTCHAs are not, unless an alternative exists.

10. **Name two quick checks for 3.3.8 on a login page.** Paste works in the fields, and the

fields have proper `autocomplete` so password managers can fill them. Also: no cognitive CAPTCHA.

## 8. 🧪 Hands-on task

**Objective:** test all six WCAG 2.2 A/AA criteria on real pages and fill the WCAG 2.2 section of a report.

**Sites (all verified working):**

- [https://www.bbc.com/](<https://www.bbc.com/>) (sticky header + cookie banner → **2.4.11**, target sizes in the nav → **2.5.8**)

- [https://www.flipkart.com/](<https://www.flipkart.com/>) (login flow with OTP → **3.3.8**; checkout/address forms → **3.3.7**; tiny icons → **2.5.8**; carousels/sliders → **2.5.7**)

- [https://www.gov.uk/](<https://www.gov.uk/>) (good-practice reference: consistent help/contact links → **3.2.6**, focus styles → **2.4.11**)

- [https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/](<https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/>) (correct modal focus handling, a reference for "focus moves in and returns")

- [https://www.youtube.com/](<https://www.youtube.com/>) (player progress bar slider → **2.5.7**; small player icons → **2.5.8**)

**Tools:** keyboard, Chrome DevTools Inspect tooltip, axe DevTools ( `target-size` rule), optional Accessibility Insights for Web.

**Steps**

1. Make a table with rows 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 and columns: Site/Page, Result (Pass/Fail/N/A), Evidence, Bug title.

2. **2.4.11:** on [bbc.com](<http://bbc.com/>), **don't** accept cookies yet. Tab through the page with the banner showing, then scroll down and Shift+Tab back up under the sticky header. Repeat at 200% zoom. Record any moment focus is completely hidden.

3. **2.5.7:** on YouTube, can you seek the video without dragging (click on the bar, arrow keys, buttons)? On Flipkart, can a price-range slider be set without dragging (input boxes or a drop-down)?

4. **2.5.8:** on Flipkart and BBC, inspect 5 small controls each (close icons, social icons, pagination dots, checkboxes). Write down W × H and whether the spacing exception applies.

5. **3.2.6:** on [gov.uk](<http://gov.uk/>), open 4 different pages and note where "Help"/"Contact" links appear in the page order. Do the same on Flipkart (Help Centre / 24×7 Customer Care).

6. **3.3.7:** on Flipkart, go through add-address / checkout **without placing an order**. Is any information asked twice?

7. **3.3.8:** on Flipkart login, check that you can paste into the phone/email and OTP fields and that `autocomplete` is set (Inspect). Note any CAPTCHA type. **Don't submit real credentials.** **Only test whether paste works.**

8. Run axe DevTools (WCAG 2.2 AA) on one page from each site and see which of your findings axe also flagged (most likely only `target-size` ).

**Hints / expected findings:** cookie banners on news sites often cover focused links at the bottom (2.4.11). Carousel dots and close icons are frequently under 24 px (2.5.8, but check spacing). Sliders usually have keyboard support but not always a click-only alternative (2.5.7). [gov.uk](<http://gov.uk/>) is a good *pass* reference for 3.2.6.

**Deliverable:** the filled 6-row table + at least 3 bug reports in the format from section 6, each with a screenshot or the Inspect measurement.

**Time:** 2–2.5 hours.

**You are done when…** every one of the six SCs has a justified Pass/Fail/N/A for at least two sites, at least one 2.5.8 entry includes a spacing-exception analysis, and you can explain to a teammate why only `target-size` was caught by axe and the other five needed manual testing.

## 9. Key takeaways

- The audit is **per page**: copy the template, list hidden components, scan (full + partial for now), export, paste, and **link it in the HRW scope sheet**. Automated part by Friday, manual from Monday.

- WCAG 2.2 adds **six A/AA** criteria, and **4.1.1 Parsing is gone**.

- **2.4.11:** a focused element must never be completely hidden behind sticky or overlay content. Tab *and* Shift+Tab, also at 200% zoom.

- **2.5.7:** every drag needs a click/tap alternative. Keyboard alone isn't enough.

- **2.5.8:** measure the **clickable area** (24 × 24) with the Inspect tooltip, and remember the spacing exception.

- **3.2.6:** help links and widgets keep the **same relative order** across a flow.

- **3.3.7 / 3.3.8:** don't make users retype or remember. Allow paste and password managers, and avoid transcription CAPTCHAs.

- When unsure whether something is a violation: **log it with evidence**, and the team or developers will validate it.
