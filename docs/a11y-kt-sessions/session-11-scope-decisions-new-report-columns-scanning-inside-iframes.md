<!-- Converted from: Session 11 – Scope Decisions, New Report Columns & 409a50e0dca38192b155f3ad34496f74.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 11 – Scope Decisions, New Report Columns & Scanning Inside iframes

> 💡 🎯 **What you will learn:**
>
> - Which Section 508 / EN 301 549 items were put **out of scope** for HackerRank for Work (PDFs/downloads, preservation of accessibility, help and support articles), and how they are marked in the sheet
>
> - The **new tracking columns** added to the accessibility report and the scope tracker (Dev/QA comments, Dev owner, Dev status, Full Audit Completion Date, QA Auditor) and why each one matters
>
> - What an **iframe** is, why axe DevTools **partial scans** struggle with dropdowns inside iframes, and the "open the iframe's source URL in a new tab" fix
>
> - How to record a scope decision so that a later **ACR** (Accessibility Conformance Report) stays honest
>
> 🎥 Source: `A11ySession11.mp4` · Duration 7:20 · Presenter: Sathwika (with Vinuthana and Chandan)

> 💡 📚 **Related pages:** terms such as WCAG, ACR and screen reader are
>
> explained in 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>). axe DevTools install and use: 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). The standards discussed here were introduced in **Session 10 - Section 508 and EN 301** **549**. Partial scans were taught in 🎓 Session 08 – axe DevTools Hands-

> on: Full-Page & Partial-Page Scans, Exports and the Coverage Sheet. The full fix for auto-closing dropdowns follows in **Session 12 - Keeping** **Dropdowns Open for Partial Scans**.

## 1. Session summary

This short session closes the knowledge-transfer (KT) series. Sathwika reports the scope decisions she took with the manager, Sushil. **PDFs and all** **downloadable formats are out of scope**, so the Section 508 *Electronic* *Documents* row and the EN 301 549 *Electronic Documents* and *Preservation of* *Accessibility* rows don't need testing. **Help URLs, support articles and support** **documents are out of scope too**, which settles the question raised in Session 10. These rows are greyed out ("hash colour") in the *Section 508 & EN standards* tab: testers ignore the grey rows, test the white ones, and treat the green ones as already covered. Vinuthana passes on a request from Dutesh for four new columns in every accessibility report: **Dev comments, QA comments, Dev owner** **and Dev status** (will it be fixed or not). The aim is that the whole team follows one practice before remediation starts. Sathwika also added **Full Audit Completion** **Date** and **QA Auditor** to the HRW scope tracker. The date shows which feature releases happened after the audit; the auditor name tells developers whom to ask. Finally she answers a query from Priyanka and Manasa: when you try a **partial axe** **scan on a dropdown inside an iframe**, the dropdown closes as soon as you click the axe panel. Her workaround is to find the `<iframe>` in DevTools, **open its** `src` **URL in a new tab** and scan it there. The recording ends mid-demo; the complete procedure, including Chrome's **"Emulate a focused page"** setting, is in Session 12.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Out of scope** | Deliberately excluded from this audit by a<br>documented decision. It is not tested and<br>must be stated in the final report. | "PDF exports are out of<br>scope for the Q4 audit." |
| **Downloadable /**<br>**electronic**<br>**document** | A file the user downloads or opens<br>outside the web page: PDF, DOCX, XLSX,<br>PPTX, CSV. Covered by Section 508 E205<br>and EN 301 549 clause 10. | Downloading a candidate<br>report as PDF |
| **Preservation of**<br>**accessibility** | When content is exported or converted<br>(e.g. page → PDF), the accessibility<br>information (headings, tags, alt text, table<br>structure) must survive. Section 508<br>504.2.1, EN 301 549 11.8.3. | An exported report that<br>keeps its table headers |
| **Remediation** | The phase where developers fix reported<br>accessibility bugs, followed by QA<br>retesting. | "Remediation planned for<br>January–March." |
| **Dev status** | A column recording the developer<br>decision on a finding: will fix, won't fix<br>(with reason), fixed, duplicate. | "Won't fix – product<br>decision, documented in<br>ACR" |
| **QA auditor** | The tester who audited the page and<br>owns its findings. | "QA Auditor: Deepika" |
| **iframe** | `<iframe>` = *inline frame*. A separate<br>HTML document embedded inside the<br>page, with its own URL ( `src` ), DOM and<br>often its own origin (domain). | HackerRank's code IDE<br>inside "Create Front-end<br>Developer Question" |
| **Origin / cross-**<br>**origin** | Origin = scheme + domain + port. An<br>iframe from another domain is **cross-**<br>**origin**: the parent page's scripts can't<br>reach inside it. | Parent `hackerrank.com` ,<br>iframe `…ide.in-`<br>`vmprovider…hrcdn.net` |
| **Partial scan** | An axe DevTools scan of only a selected<br>region ("Select component" → Mouse<br>Selection) instead of the whole page. | Scanning only an opened<br>dropdown |
| **Auto-closing**<br>**dropdown** | A dropdown or menu that closes when the<br>page loses focus or a click lands<br>elsewhere, for example on DevTools. | The "Created in"<br>dropdown closing when<br>you click the axe panel |

## 3. In-depth notes

### 3.1 Scope decision: documents, preservation, help/support

`[00:07]–[01:52]`

- The two items parked in Session 10, **Electronic Documents** and **Preservation** **of Accessibility**, were discussed with **Sushil**.

- **Decision 1:** PDFs and **any downloadable formats are out of scope**. Both rows relate only to downloads, so both are out of scope. The KT sessions are now complete.

- **Decision 2: Help URLs, support articles and any support documents are out** **of scope.** This closes the Session 10 debate about the support site and "Submit a request" portal.

- In the sheet these rows are coloured grey ("hash colour") so nobody tests them.

![Scope decisions highlighted in the standards matrix](assets/session-11/s11-p04-img01.png)

> **AI image explanation (PDF page 4):** Several rows in the Section 508 testing matrix are shaded grey, while multimedia and other rows remain unshaded. The visual distinction supports the session’s discussion of which checks apply to the audit scope.

Grey rows = out of scope, white rows = test them, green rows = already covered by WCAG

testing. Electronic Documents is greyed after the scope decision.

**How to read the 508 & EN tab after this session** `[03:12]–[03:47]` :

| Colour | Meaning | Your action |
| --- | --- | --- |
| ⬜ White | In scope and new | Test it on your<br>page |
| 🟩 Green | Covered by WCAG 2.2 AA / screen-reader work | Mark covered |
| ⬛ Grey<br>("hash") | Out of scope (documents, preservation,<br>documentation, support services) | Don't test |

> 💡 ⚠ **Note – "out of scope" for testing still has to be** ***reported*****.** An ACR
>
> must not silently skip criteria. For out-of-scope items, write e.g. *"Not* *Evaluated – downloadable PDF reports were excluded from this audit* *(decision 13 Nov, owner: Sushil)"*. If you leave them blank or mark them "Supports", the report becomes inaccurate, and customers use ACRs in procurement and legal decisions. Also keep in mind that a **CSV/PDF** **export a recruiter downloads is part of the product**. A later audit should include at least a quick tagged-PDF check (Acrobat → *Accessibility* *Check*) and an Excel check (*Review → Check Accessibility*).

> 💡 💡 **Senior tester tip:** write every scope decision in **one place** (a "Scope
>
> & assumptions" tab or Confluence page) with date, decision owner, rationale and review date. Six months later nobody remembers why help articles were skipped. The ACR remarks and the next audit plan both depend on this log.

### 3.2 New columns in every accessibility report \[02:04\]–\[03:05\]

Vinuthana relays a request from **Dutesh** (engineering) after a call. Add four columns to each per-page report now, even though they are only used during remediation:

| New column | Who fills it | Purpose |
| --- | --- | --- |
| **Dev comments** | Developer | Technical notes: root cause, component shared with<br>other pages, proposed fix |
| **QA comments** | Tester | Retest notes, clarifications, evidence links |
| **Dev owner** | Lead /<br>developer | Who is fixing it |
| **Dev status** | Developer / PM | Will be fixed / won't be fixed (and why) / fixed /<br>duplicate |

- Reason: adding them **before** remediation means **one consistent practice** across all scrum teams, instead of each team inventing its own columns later.

- Sathwika will add them to the **sample report** so new copies include them. People who **already copied** the sample must add the columns themselves. Vinuthana asks her to announce this in the channel.

### 3.3 New columns in the HRW scope tracker \[03:47\]–\[05:05\] The HRW scope (Recruiter + Candidate Interview + Candidate Test) – Scrum

**owners** sheet lists each page URL and a link to its accessibility report. Two columns were added:

![Audit ownership and completion columns](assets/session-11/s11-p07-img01.png)

> **AI image explanation (PDF page 7):** The scope spreadsheet includes Full Audit Completion Date and QA Auditor, with a metrics area for completed and remaining pages. These fields make ownership and audit progress explicit.

The two new tracker columns, Full Audit Completion Date and QA Auditor, next to the progress

metrics used for the weekly status update.

![Per-page report links in the audit scope sheet](assets/session-11/s11-p08-img01.png)

> **AI image explanation (PDF page 8):** The spreadsheet lists accessibility report files alongside a column for duplicate-URL screenshots and a full-audit completion date. It connects each scoped page to its evidence and final report.

Each scoped page links to its own accessibility report. Pages with no issues are still listed ("No

issues found") as audit evidence.

| Column | Why it matters |
| --- | --- |
| **Full Audit**<br>**Completion Date** | Remediation may happen months later (January or March). Knowing<br>the audit date tells you **which feature releases shipped after the**<br>**audit**, so you know what may have changed or regressed. Requested<br>by Sushil. |
| **QA Auditor** | If a developer has a question about a finding, they know whether to<br>contact Sathwika or Deepika (or whoever audited it). |

- Fill these **only after** you finish the **manual audit** of a page, one page at a time.

- The manual audit results (pass/fail per checkpoint, exported axe results) go **into the same per-page sheet**.

> 💡 💡 **Senior tester tip:** also record the **build/version or release tag** and the
>
> **browser + AT versions** (e.g. *Chrome 131, VoiceOver macOS 15.1*). "Audited 13 Nov" is useful. "Audited on release 2025.11.2 with VoiceOver 15.1" makes a regression argument easy to settle.

### 3.4 Partial scans inside iframes: the auto-closing dropdown problem \[05:05\]–\[07:20\] The query (from Priyanka, also Manasa): on the Create Front-end Developer

**Question** page, the code IDE is inside an **iframe**. To scan a dropdown or modal in it, the normal hidden-component steps are:

1. Open **axe DevTools** → **Partial page scan** ("Select component").

2. Turn **Mouse Selection: OFF**, open the dropdown, then turn **Mouse Selection:** **ON** to pick the open dropdown.

The problem: **as soon as you toggle Mouse Selection or click anywhere in the** **axe panel, the dropdown closes**, so you can never select it.

![Partial-scan picker near an embedded project editor](assets/session-11/s11-p09-img01.png)

> **AI image explanation (PDF page 9):** The Create Front-end Developer Question page contains an embedded editor while axe’s component picker is open below. The picker outlines an outer page region, illustrating difficulty selecting content within a frame from the parent page.

The axe partial-scan panel. Clicking "Mouse Selection" moves focus into DevTools, and that is

what makes many dropdowns close.

**Sathwika's workaround** `[06:28]` :

1. Open **DevTools** → **Elements** and search ( `Cmd/Ctrl + F` ) for `iframe` .

2. Hover the `<iframe>` element and confirm the blue highlight covers exactly the block you want to test (here, the IDE).

3. **Right-click the** `src` **URL** → **"Open in new tab"**.

4. In the new tab the iframe content is a **normal top-level page**. Refresh it and run your full or partial scan there.

![Locating the editor iframe in Elements](assets/session-11/s11-p10-img01.png)

> **AI image explanation (PDF page 10):** Chrome highlights the embedded editor while a search for IFRAME identifies its iframe element and src attribute. The frame’s source URL is the route to testing that embedded document directly.

Find the iframe in the Elements panel; the page highlight shows which region it renders.

![Iframe markup selected on the question-creation page](assets/session-11/s11-p11-img01.png)

> **AI image explanation (PDF page 11):** The Elements panel shows the selected editor iframe below the Create Front-end Developer Question interface. The screenshot makes the boundary between parent-page controls and embedded editor content visible.

The `src` attribute is the iframe's own URL (here a different host from [hackerrank.com](<http://hackerrank.com/>), i.e. cross- origin). Right-click it → Open in new tab. Note the iframe has `title="Web IDE"` , which is good:

frames need a title.

![Editor iframe source highlighted](assets/session-11/s11-p12-img01.png)

> **AI image explanation (PDF page 12):** The embedded IDE is highlighted and the iframe’s source link is selected in the DOM. This is the specific URL used to open the editor as a standalone page for further scanning.

Hovering the `<iframe>` node highlights its region on the page. Make sure it covers the component

you want to scan before opening the `src` .

The recording ends while the new tab is being refreshed. A frame at the end shows Chrome's "This site can't be reached" for the IDE host, so the direct-URL trick may need the page reloaded or a fresh session token. The full working procedure, which adds **"Emulate a focused page"**, is in **Session 12**.

> 💡 💡 **Senior tester view – why this happens and what else works**
>
> - **Why it closes:** most custom dropdowns close on the `blur` or `focusout` event, or when `document.hasFocus()` becomes false. Clicking DevTools or the axe panel takes focus away from the page, so the component thinks you clicked away. Chrome's **Rendering** → **"Emulate a focused page"** keeps the page reporting focus and is the cleanest fix (Session 12).

> - **Why open the** `src` **:** a **cross-origin** iframe is a separate document. Opening it on its own makes it the top-level page, so selections, scans and console commands apply to it directly.
>
> - **Caveats:** (1) some iframe URLs are **short-lived or token-protected** and fail to load in a new tab ("This site can't be reached"); in that case reload the parent and copy a fresh `src` . (2) Standalone, the iframe content may look different (no parent styles or messages), so confirm the component is in the same state. (3) Remember the **parent** page's checks too: the `<iframe>` needs a meaningful `title` (axe rule `frame-title` , WCAG **4.1.2**), and focus must move into and out of the frame logically (**2.4.3**).
>
> - **Alternatives:** in DevTools Console, type `setTimeout(() => { debugger; },` `3000)` , press Enter, then open the dropdown within 3 s. The page freezes with the dropdown open and you can inspect it. Or pick the iframe in the Console's **context dropdown** ("top" → the frame) to run scripts inside it. axe-core also scans iframes automatically in a full- page scan when it can inject into them.

## 4. Tools shown in this session

> 💡 🔧 Full install steps: 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). 🎥 = shown in
>
> video, 📘 = general.

| Tool | Where | How it was used |
| --- | --- | --- |
| **Google Sheets –**<br>**"Accessibility Report for a**<br>**Sample Page"**, tab *Section*<br>*508 & EN standards* | `[01:52]–`<br>`[03:39]` | 🎥 Out-of-scope rows shaded grey via the<br>fill-colour picker; testers ignore grey rows. |
| **Google Sheets – "HRW**<br>**scope (Recruiter +**<br>**Candidate Interview +** | `[03:47]–`<br>`[05:05]` | 🎥 New columns *Full Audit Completion Date*<br>and *QA Auditor*; per-team tabs (Screen, |
| **Candidate Test) – Scrum**<br>**owners"** |  | Editors, Old Candidate, Codepair, Data,<br>Team management…); report-link column. |
| **axe DevTools (Deque) –**<br>**Partial page scan** | `[05:47]–`<br>`[06:22]` | 🎥 DevTools → *axe DevTools* tab → *Partial*<br>*page scan* → **Mouse Selection ON/OFF** →<br>select element → *Scan*. 📘 Install: Chrome<br>Web Store → "axe DevTools – Web<br>Accessibility Testing" → Add to Chrome →<br>restart DevTools. |
| **Chrome DevTools –**<br>**Elements panel** | `[06:28]–`<br>`[07:06]` | 🎥 `Cmd+Option+I` / `Ctrl+Shift+I` →<br>`Cmd/Ctrl+F` search "iframe" → hover to<br>highlight → right-click the `src` link → **Open**<br>**in new tab**. |

## 5. How to test it yourself – step-by-step checklist

**Scope housekeeping**

Open your copy of the report → *Section 508 & EN standards*: skip grey rows, mark green rows covered, test white rows.

Add the four columns **Dev comments, QA comments, Dev owner, Dev status** to your report if it was copied before this change.

After finishing a page's manual audit, fill **Full Audit Completion Date** and **QA** **Auditor** in the HRW scope tracker.

Record any page-specific exclusions in a scope note (date, who decided, why).

**Scanning a component inside an iframe**

Identify whether the component lives in an iframe: DevTools → Elements → search `iframe` → hover each one.

Check the iframe itself: does it have a meaningful `title` ? Can you Tab into and out of it?

Try the normal partial scan. If the dropdown closes, first enable **Rendering** → **Emulate a focused page** (Session 12).

If still blocked, right-click the iframe's `src` → **Open in new tab** → reload → open the component → partial scan.

Export the results and paste them into the page report, noting "scanned via iframe src in new tab" in the QA comments.

Do a quick manual keyboard + screen reader check of the component in the **original** page context, since standalone behaviour may differ.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| iframe has no `title`<br>or a generic one<br>("iframe", "frame1") | 4.1.2 (A) | Major | `[Create Question] IDE`<br>`iframe lacks a`<br>`descriptive title` |
| Focus can't leave the<br>iframe with Tab /<br>Shift+Tab | 2.1.2 No Keyboard<br>Trap (A) | Critical | `[Create Question]`<br>`Keyboard focus trapped`<br>`inside IDE iframe` |
| Focus jumps<br>unpredictably into or<br>out of the iframe | 2.4.3 Focus Order<br>(A) | Major | `[Create Question]`<br>`Focus order skips from`<br>`Step 2 into IDE toolbar`<br>`unexpectedly` |
| Dropdown inside<br>iframe has no<br>accessible name or<br>state | 4.1.2 (A) | Major | `[IDE] Language`<br>`dropdown not announced`<br>`with name or expanded`<br>`state` |
| Dropdown closes<br>when it loses focus to<br>an assistive<br>technology or<br>magnifier | 2.1.1 (A) / 1.4.13 (AA)<br>when hover/focus<br>content vanishes | Major | `[Interviews] "Created`<br>`in" menu closes before`<br>`screen-magnifier users`<br>`can read options` |
| Exported PDF report<br>untagged (when<br>documents come into<br>scope) | Section 508 E205.4<br>/ EN 10.x | Major | `[Candidate report]`<br>`Downloaded PDF has no`<br>`tags/headings` |

> 💡 Only log the last row when the scope includes documents. With the
>
> current decision it goes into the ACR as "Not Evaluated".

## 7. Interview / revision questions

1. **What three groups of items were made out of scope here?** Downloadable documents (PDFs etc.), preservation of accessibility in exports, and help/support articles and documents.

2. **How should out-of-scope items appear in an ACR?** As "Not Evaluated" or with an explicit remark explaining the exclusion. Never as "Supports" and never left blank.

3. **Why add Dev/QA comments, Dev owner and Dev status columns before** **remediation starts?** So all teams track findings the same way from day one, with clear ownership and an explicit fix/won't-fix decision.

4. **Why record the Full Audit Completion Date?** Remediation can happen months later. The date shows which releases shipped after the audit, which may have changed the page.

5. **What is an iframe and why is it tricky for automated scans?** An embedded separate document, often cross-origin. Tools and scripts in the parent page can't fully reach inside it, and focus changes between frames make dropdowns close.

6. **Why does a dropdown close when you click the axe panel?** The page loses focus (blur/focusout), and many custom dropdowns close on blur.

7. **Name two ways to keep it open.** Chrome DevTools Rendering → "Emulate a focused page"; or freeze the page with `setTimeout(() => { debugger }, 3000)` . Opening the iframe `src` in a new tab is a third option for iframe content.

8. **What must you check on the** `<iframe>` **element itself?** A meaningful `title` (4.1.2) and sensible keyboard focus movement into and out of it (2.4.3, 2.1.2).

## 8. 🧪 Hands-on task – "Scan a component that lives inside an iframe"

**Objective:** practise finding iframes, judging their accessibility, and running axe scans on content inside them, including the "open src in new tab" technique.

**Sites (verified working):**

- [https://www.w3schools.com/html/tryit.asp?filename=tryhtml\_iframe](<https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe>) – the result pane is an iframe, and the example itself contains an iframe

- [https://www.w3schools.com/html/html\_iframe.asp](<https://www.w3schools.com/html/html_iframe.asp>) – page explaining iframes, with embedded examples

- [https://www.youtube.com/](<https://www.youtube.com/>) – open any video and use **Share** → **Embed** to see the embed iframe code; or [https://www.ted.com/talks](<https://www.ted.com/talks>) (talk pages embed players)

**Tools:** Chrome DevTools, axe DevTools extension, VoiceOver or NVDA.

**Steps:**

1. On the w3schools Tryit page, open DevTools → Elements → `Cmd/Ctrl + F` → type `iframe` . Count how many iframes there are and note each one's `title` and `src` .

2. Hover each iframe node and screenshot the blue highlight on the page.

3. Run an **axe full-page scan** on the Tryit page. Do any results come from inside the iframes (look at the "Element location" or frame path)? Is `frame-title` reported?

4. Right-click the result iframe's `src` (or copy it) → **Open in new tab** → run a full scan there. Compare issue counts with step 3.

5. Keyboard test: from the address bar, Tab through the Tryit page. Can you get into the editor, into the result frame and back out with Shift+Tab? Note any trap.

6. Screen reader: navigate to each iframe. What does the screen reader announce (frame title? "frame"?).

7. Write a short scope note as if this were your audit, e.g. "Embedded third-party video players excluded; tested only the parent page's iframe title and

keyboard entry/exit". Include date, owner and reason.

8. Fill in a mini tracker row: Page URL | Report link | Full Audit Completion Date | QA Auditor | Dev owner | Dev status (use placeholders).

**What to look for / hints:** you will likely see at least one iframe with a weak or missing `title` , and some differences between "scan in parent" and "scan of src in new tab" counts. Code-editor areas often have keyboard behaviour where Tab inserts a tab character. Look for an escape key or instructions, because without one it's a 2.1.2 risk.

**Deliverable:** a table of iframes (title, src host, same-origin or cross-origin, axe issues in parent vs new tab, keyboard enter/exit OK?), 2 bug reports, and your scope note.

**Time estimate:** 60–75 minutes.

✅ **You are done when…** you can show, for at least one iframe, the issues you only found by opening its `src` in a new tab; you have checked its `title` and keyboard entry/exit; and your scope note would let a stranger understand what was excluded and why.

## 9. Key takeaways

- **Out of scope for HRW:** downloadable documents (PDF/Office), preservation of accessibility in exports, and help/support articles. These are grey rows in the 508 & EN tab. *Grey = skip, green = covered, white = test.*

- "Out of scope" is a **testing** decision, not a **reporting** one. Note it explicitly in the ACR and keep a dated scope log.

- Every report now carries **Dev comments, QA comments, Dev owner, Dev** **status**, and the scope tracker carries **Full Audit Completion Date** and **QA** **Auditor**, so remediation months later stays traceable.

- Components inside **iframes** are separate documents. Partial scans can fail because dropdowns close when focus moves to DevTools.

- Workaround: find the `<iframe>` in Elements → **open its** `src` **in a new tab** → scan there. Better still, use **"Emulate a focused page"** (Session 12).

- Don't forget the iframe element itself: a meaningful `title` and clean keyboard **entry/exit**.

## Links preserved from PDF

- <https://app.notion.com/p/Session-08-axe-DevTools-Hands-on-Full-Page-Partial-Page-Scans-Exports-and-the-Coverage-Sheet-409a50e0dca381e78f4fcfc73a9b91ad?pvs=21>
