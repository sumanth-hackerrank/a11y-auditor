<!-- Converted from: Session 01 – Foundations, axe DevTools Scans, Text 409a50e0dca381f4bfb5caf0a7ff5b1e.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 01 – Foundations, axe DevTools Scans, Text Alternatives (1.1) & Time-based Media (1.2)

> 💡 🎯 **What you will learn:**
>
> - Who accessibility testing is for (the four disability groups) and how to think like those users while testing
>
> - What WCAG, conformance levels (A / AA / AAA), success criteria and Deque's "79 checkpoints" are, and how they relate to each other
>
> - How to run automated scans with **axe DevTools** the right way: the **four scan flows** (full page, hidden components, "Emulate a focused page", iframes)
>
> - How to classify and log image problems under WCAG **1.1.1 Non-text** **Content** (active, informative, decorative, complex, CSS, input-type images, CAPTCHA, audio/video)
>
> - How to test **Time-based Media** (1.2.1 – 1.2.5): transcripts, captions and audio descriptions

> 💡 🎥 Source: `A11ySession1.mp4` · Duration 36:27 · Presenter: Sathwika
>
> (questions from Chandan and Badri; earlier workshops by Mahesh are referenced)

> 📚 Related pages: 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) · 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) · ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>)

## 1. Session summary

This first session builds the vocabulary and the working method for the whole course. The presenter explains that accessibility testing makes sure people with **visual, hearing, motor and cognitive disabilities** can use the website, and that the team tests against **WCAG 2.1 Level AA** – about 50 success criteria. Because the official WCAG document is long and hard to read, the team follows **Deque's** **checklist**, which splits those ~50 criteria into **79 practical checkpoints**. Each checkpoint is marked *Pass / Fail / Not Applicable* in a Google Sheet ("79 – Accessibility Checklist Sample Report"), and every failure is logged in the "Issues Reported" tab with its success-criterion number. Testing has two halves: **automated** (the axe DevTools Chrome extension) and **manual** (going through the 79 checkpoints). The automated half has **four flows** you must always cover: a full page scan, scanning hidden components after opening them, ticking **"Emulate a** **focused page"** in Chrome's Rendering panel so dropdowns stay open during a scan, and opening **iframe** content in its own tab. The session then walks through section **1.1 Text Alternatives** (the six image types + CAPTCHA + audio/video) and section **1.2 Time-based Media** (transcripts, captions, audio descriptions), using HackerRank's Interviews page, Calendar Integrations pop-up and Home-page welcome video as live examples.

## 2. Key terms introduced

> 💡 For the full glossary and the WCAG A/AA matrix see 🧭 00 · Start Here:
>
> Accessibility Foundations and ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Accessibility**<br>**(a11y)** | Building websites so people with<br>disabilities can perceive,<br>understand, navigate and interact<br>with them. "a11y" = a + 11 letters + y. | A blind user can book an<br>interview using only a screen<br>reader and keyboard. |
| **Assistive**<br>**technology (AT)** | Software/hardware a person with a<br>disability uses to access a computer. | Screen readers, screen<br>magnifiers, switch devices,<br>voice control. |
| **Screen reader** | Software that reads the screen aloud<br>(or to a braille display) and lets users<br>move around with the keyboard. | NVDA and JAWS (Windows),<br>VoiceOver (macOS/iOS),<br>TalkBack (Android). |
| **WCAG** | *Web Content Accessibility*<br>*Guidelines* – the international<br>standard, published by the W3C's<br>**WAI** (Web Accessibility Initiative),<br>that defines what "accessible"<br>means. | WCAG 2.0 (2008), 2.1 (2018), 2.2<br>(2023). |
| **Principle (POUR)** | The four top-level groups of WCAG:<br>**P**erceivable, **O**perable,<br>**U**nderstandable, **R**obust. | Section 1 = Perceivable, 2 =<br>Operable, 3 = Understandable, 4<br>= Robust. |
| **Guideline** | A group of related success criteria<br>under a principle. | 1.1 Text Alternatives, 1.2 Time-<br>based Media. |
| **Success**<br>**criterion (SC)** | One testable rule in WCAG, with a<br>number and a level. A page either<br>passes or fails it. | SC **1.1.1 Non-text Content (Level**<br>**A)**. |
| **Conformance**<br>**level (A / AA /**<br>**AAA)** | How strict a set of rules is. A =<br>minimum, AA = the industry/legal<br>target, AAA = strictest. Levels are<br>cumulative: AA means "all A + all AA<br>criteria". | HackerRank targets **WCAG 2.1**<br>**AA**. |
| **Checkpoint** | Deque's practical breakdown of a<br>success criterion into smaller tests.<br>One SC can become several<br>checkpoints. | SC 1.1.1 → checkpoints 1.1.1.a<br>(Active Images) … 1.1.1.h (Audio<br>or Video). |
| **Deque / axe** | Deque Systems is an accessibility<br>company. **axe-core** is its open-<br>source rules engine; **axe DevTools** is<br>the browser extension built on it; **axe**<br>**Auditor** is its paid manual-audit<br>platform. | The checklist links point to<br>`axeauditor.dequecloud.com` . |
| **Automated**<br>**testing** | A tool scans the code and reports<br>rule violations it can detect by itself. | axe DevTools "Full Page Scan". |
| **Manual testing** | A human checks what tools cannot<br>judge: meaning, quality, keyboard<br>flow, screen-reader output. | Checking that alt text actually<br>describes the image. |
| **Violation / issue** | A failure found by a tool or tester. | "Frames must have an<br>accessible name". |
| **Alternative text**<br>**(alt text)** | A short text replacement for an<br>image, read by screen readers. Set<br>with `alt=""` , `aria-label` , `aria-`<br>`labelledby` or `title` . | `<img src="logo.svg"`<br>`alt="HackerRank Logo">` |
| **ARIA** | *Accessible Rich Internet*<br>*Applications* – HTML attributes<br>( `role` , `aria-label` , `aria-`<br>`expanded` …) that add accessibility<br>information to custom widgets. | `<div role="listbox" aria-`<br>`label="Select date range">` |
| **Accessible**<br>**name** | The name a screen reader<br>announces for an element (comes<br>from text content, alt, aria-label,<br>etc.). | A button's accessible name<br>"Create Interview". |
| **iframe** | A web page embedded inside<br>another page. Tools often can't scan<br>inside it. | The code-editor/preview inside<br>HackerRank's interview pad. |
| **Transcript** | A text version of all spoken words<br>and important sounds in<br>audio/video. | A text file under a podcast. |
| **Captions** | Synchronized on-screen text of<br>dialogue and important sounds, for<br>Deaf/hard-of-hearing users. | Subtitles in the HackerRank<br>welcome video. |
| **Audio**<br>**description** | Extra narration describing important<br>visual information that isn't spoken,<br>for blind users. | "The user clicks the green<br>Create Test button." |
| **VPAT / ACR** | *Voluntary Product Accessibility*<br>*Template* – a standard form a<br>company fills to report how its<br>product conforms to WCAG; the<br>filled form is an *Accessibility*<br>*Conformance Report*. Customers'<br>"audit reports" mentioned in the<br>video feed into this. | A customer asks HackerRank for<br>its VPAT before buying. |

## 3. In-depth notes

### 3.1 Why we test and who we test for \[00:28 – 04:00\]

The presenter opens by saying that understanding **terminology and the user's** **point of view** matters more than memorising the checklist: when you are confused about a checkpoint, ask *"how would a disabled user experience this?"* and the answer usually becomes obvious. A Confluence page with recordings and slides from earlier workshops (by Mahesh) explains why customers demand accessibility.

We target **four groups of users**:

| Group | Who | What it leads to in testing |
| --- | --- | --- |
| **Visual** | Blind, low vision, colour-blind<br>users | Screen-reader checks, alt text,<br>colour contrast, zoom/reflow |
| **Hearing**<br>**(auditory)** | Deaf and hard-of-hearing users | Captions and transcripts for<br>audio/video |
| **Motor**<br>**(physical)** | Users who can't use a mouse<br>precisely (tremor, paralysis, RSI) | Full keyboard navigation, visible<br>focus, big enough targets |
| **Cognitive** | Learning disabilities, attention<br>difficulties, memory issues | Predictable, consistent navigation;<br>clear language; no distracting<br>motion |

> 💡 ⚠ **Note:** In the recording, hearing disability is described as "people who
>
> have problems understanding the screen reader". That is a slip – screen

> readers are mainly used by **blind / low-vision** users. Hearing-impaired users need **captions and transcripts**, which is exactly the point made next in the video. Also consider **temporary** (a broken arm) and **situational** (bright sunlight, a noisy train) disabilities – accessibility helps everyone.

### 3.2 WCAG, levels, success criteria and checkpoints \[04:20 – 08:00]

HackerRank targets **WCAG 2.1 Level AA**.

- **WCAG** is published by the W3C's **Web Accessibility Initiative (WAI)**. Versions build on each other: 2.0 → 2.1 → 2.2. Anything that passes 2.1 also passes 2.0.

- **Levels:** the presenter used the analogy "if there are 100 problems and you solve 60 you are A, 70 you are AA". Treat that only as a loose picture. The precise rule is: every success criterion is *labelled* A, AA or AAA. To claim **AA**, the page must pass **every A criterion and every AA criterion**.

- **Each success criterion targets one specific problem** – one for colour contrast, one for keyboard access, one for names/roles for screen readers, and so on.

![W3C informative-images tutorial](assets/session-01/s01-p07-img01.png)

> **AI image explanation (PDF page 7):** The W3C WAI Images Tutorial is open to “Informative Images,” with navigation for informative, decorative, and functional images. It explains that the text alternative should convey the information or purpose communicated by the image.

The W3C WAI Images Tutorial ([w3.org/WAI/tutorials/images](<http://w3.org/WAI/tutorials/images>)) explains each image type with

examples – bookmark it for checkpoint 1.1.1.

![WCAG quick reference and Text Alternatives](assets/session-01/s01-p08-img01.png)

> **AI image explanation (PDF page 8):** The WCAG quick reference shows Principle 1, Perceivable, including Guideline 1.1 Text Alternatives and success criterion 1.1.1 Non-text Content, Level A. The left navigation links to other criteria, illustrating how the standard is organised.

The WCAG Quick Reference lets you filter by version and level. Notice the numbering: Principle 1

→ Guideline 1.1 → Success Criterion 1.1.1 – Level A.

> 💡 ⚠ **Note – correcting a few numbers from the recording:**
>
> - WCAG 2.1 was published in **June 2018**, not 2012 (WCAG 2.0 was 2008; WCAG 2.2 came out in October 2023).
>
> - WCAG 2.1 has **78** success criteria in total: **30 at Level A, 20 at AA,** **28 at AAA**. So "A + AA" = **50 criteria** – the "about 50" in the video is correct. (WCAG 2.2 adds 9 and removes 4.1.1 Parsing, giving 55 for A + AA.)
>
> - Deque's **79 checkpoints** is a different number: it is how Deque split those 50 criteria into smaller tests. The "79" has nothing to do with

> the 78 total criteria – it's a coincidence the presenter also mentions.

**How the numbers read:** `1.1.1` = Principle **1** (Perceivable) · Guideline **1** (Text Alternatives) · Criterion **1** (Non-text Content). Deque adds a letter for its checkpoint: `1.1.1.a` , `1.1.1.b` …

### 3.3 The team checklist: "79 – Accessibility Checklist Sample Report" \[07:28 – 08:25\]

The team's working document is a Google Sheet with three tabs:

1. **A11y Checklist** – one row per checkpoint, grouped by guideline (1.1 Text Alternatives, 1.2 Time-based Media, 1.3 Adaptable …). Each row has a **Test** **Result** dropdown (Pass, Fail, Not Applicable, "Not blocker after discussion…") and **QA comments**. Each checkpoint name is a link to Deque's description of it.

2. **Issues Reported** – where each failure is logged.

3. **Open Issues at SignOff** – what is still open when the release is signed off.

![Accessibility checklist with test-result dropdowns](assets/session-01/s01-p10-img01.png)

> **AI image explanation (PDF page 10):** A Google Sheets accessibility checklist lists image and media checkpoints with coloured result dropdowns such as Pass, Fail, and Not Applicable. The columns separate checkpoint names, test results, and QA comments.

The A11y Checklist tab: every checkpoint gets a result. Fail = red, Pass = green, Not Applicable =

grey. The blue links open the checkpoint's description in axe Auditor.

![Issues Reported worksheet](assets/session-01/s01-p11-img01.png)

> **AI image explanation (PDF page 11):** The issue log has columns for page, module, accessibility checkpoint, issue found, screenshot/video link, QA status, and development status. Dropdowns classify the issue so a failed checklist item can be tracked through remediation.

Issues Reported tab: every bug must name its checkpoint category (here "Text Alternatives" /

"Distinguishable"), plus page, module, screenshot/video, QA status and Dev status.

The presenter stresses: **it is mandatory to classify each issue under the correct** **category/success criterion**. Customers' audit reports and WCAG practice both log issues by SC number, and developers pick the fix strategy from the SC.

### 3.4 Two halves of testing: automated + manual \[08:25 – 09:27\]

- **Automated:** the **axe DevTools** Chrome extension (Deque). Many automated tools exist (WAVE, Lighthouse, ARC Toolkit…), but the team standardises on axe because the checklist is also Deque's.

- **Manual:** go through all 79 checkpoints.

The video says "covering these two gives 100% test coverage". That is true **only** **because the manual checklist is complete**.

> 💡 ⚠ **Note:** Automated tools by themselves find only about **30–57 %** of
>
> accessibility issues (Deque's own study puts axe at ~57 % of issues by

> volume). They can tell that an `alt` attribute is *missing*, but not whether "image123.png" is a *useful* alt text, whether captions are accurate, or whether keyboard focus order makes sense. Never mark a page "accessible" after only an axe scan.

### 3.5 The four axe DevTools scan flows \[09:27 – 15:42\]

The demo uses HackerRank's **Interviews** page ( `hackerrank.com/work/interviews` ). Open DevTools (F12) → **axe DevTools** tab.

![Interviews page with axe DevTools open](assets/session-01/s01-p12-img01.png)

> **AI image explanation (PDF page 12):** HackerRank’s interview list is shown above the docked axe DevTools panel. The filters, search field, and Create Interview button form the page being prepared for an automated scan.

The axe DevTools start screen (axe-core 4.9.1). The free version gives "Full Page Scan"; the guided-test tiles (Table, Keyboard, Modal Dialog, Interactive Elements, Structure…) are paid

"Intelligent Guided Tests".

**Flow 1 – Full page scan** `[09:55]`

Click **Full Page Scan**. axe scans everything currently in the DOM and lists issues.

![Initial axe scan with zero automatic issues](assets/session-01/s01-p13-img01.png)

> **AI image explanation (PDF page 13):** axe DevTools reports zero automatic issues on the interview-list page in its current state. This result covers the rendered state shown; it does not establish that hidden components or manual checks pass.

Zero automatic issues on the closed Interviews page. This does not mean the page is accessible

– hidden content hasn't been scanned yet.

Chandan asked whether this is what "automation" covers. Answer: **only the full** **page scan can be run in an automation pipeline** (e.g. axe-core inside Selenium/Playwright tests). The other three flows need a human to open things first – which is why manual testers must do them.

**Flow 2 – Hidden components** `[11:17]`

Menus, dropdowns, modals, tooltips and accordions are often **not in the DOM (or** **hidden) until opened**, so the first scan misses them. Open each one, then click **Re-run scan**.

![Interview-list scan overview](assets/session-01/s01-p14-img01.png)

> **AI image explanation (PDF page 14):** The axe scan overview again shows zero automatic issues while the page’s dropdowns remain closed. This provides the baseline for comparing scans after revealing additional interface content.

Before: 0 issues. After opening the filter menu and re-running: 1 new issue, located inside the menu's popper wrapper. Hidden components must be opened and scanned one by one.

![Open date filter reveals an ARIA issue](assets/session-01/s01-p15-img01.png)

> **AI image explanation (PDF page 15):** The “Created in” menu is expanded while axe reports one issue: “Certain ARIA roles must contain particular children.” The rule details identify the listbox element, showing why dropdowns must be scanned while open.

Opening the "Created in" date-range dropdown revealed a Critical issue: the `role="listbox"` element doesn't contain the required `option` children (WCAG 1.3.1). Use Highlight to see the

element on the page and read To solve this problem.

**Flow 3 – "Emulate a focused page"** `[12:19]`

Some dropdowns close **as soon as focus leaves the page** – and clicking the axe "Re-run scan" button moves focus into DevTools, so the dropdown closes before axe scans it. Fix: in Chrome DevTools click ⋮ **(three dots)** → **More tools** → **Rendering**, then tick **"Emulate a focused page"**. Chrome now pretends the page still has focus, so the dropdown stays open during the scan.

![Chrome Rendering panel with focused-page option](assets/session-01/s01-p16-img01.png)

> **AI image explanation (PDF page 16):** Chrome’s Rendering drawer displays “Emulate a focused page” beneath the axe results. This setting is used to keep temporary interface content visible when focus moves into DevTools.

The Rendering drawer (⋮ → More tools → Rendering). Scroll to "Emulate a focused page – Keep

page focused. Commonly used for debugging disappearing elements" and tick it.

![Closed-page state with zero axe issues](assets/session-01/s01-p17-img01.png)

> **AI image explanation (PDF page 17):** The interview list is visible with closed menus and an axe result of zero automatic issues. It contrasts with the issue found in an expanded dropdown.

With the checkbox ticked, the "My Interviews / All Interviews" dropdown stays open while axe

scans it, and its issue is reported.

![Open interview filter with focus emulation enabled](assets/session-01/s01-p18-img01.png)

> **AI image explanation (PDF page 18):** The Show menu exposes My Interviews and All Interviews, while “Emulate a focused page” is checked in the Rendering drawer. axe reports the ARIA-child issue in the exposed component.

Result of Flow 3: the open dropdown is included in the scan.

> 💡 💡 **Senior tip:** You can also open Rendering with **Cmd+Shift+P (Mac) /**
>
> **Ctrl+Shift+P (Win)** → type "Show Rendering". The setting resets when DevTools closes – re-tick it each session.

**Flow 4 – iframes** `[13:18]`

The demo opens a **React Native** interview pad (a VS Code-style editor). A normal scan shows **14 issues**, but the editor's settings menu sits **inside an iframe**, and even with "Emulate a focused page" ticked, the menu closes when re-scanning.

![Interview code editor with fourteen axe issues](assets/session-01/s01-p19-img01.png)

> **AI image explanation (PDF page 19):** The interview workspace contains a project explorer and code editor, with axe reporting fourteen issues. Visible rule groups include prohibited ARIA attributes, missing required ARIA children, and nested interactive controls.

The interview code-pad page: 14 issues from the outer page – but the content inside the editor

iframe can't be scanned properly from here.

Fix: in **Elements**, press **Ctrl/Cmd+F**, search `iframe` , find the `<iframe src="…">` that holds the editor, and **open that src URL in a new tab** (right-click the link → Open in new tab, or copy it). In the new tab the content is a normal page: you can tick "Emulate a focused page", open its menus and scan everything.

![Inspecting a preview iframe in DevTools](assets/session-01/s01-p20-img01.png)

> **AI image explanation (PDF page 20):** Chrome’s Elements panel highlights an iframe inside the interview workspace’s preview area. The nested preview illustrates embedded content that may require a separate scan.

Search "iframe" in the Elements panel; the `src` attribute is the URL of the embedded content.

![Searching the DOM for iframe content](assets/session-01/s01-p20-img02.png)

> **AI image explanation (PDF page 20):** The Elements panel’s search field contains “iframe,” and the matching embedded frame is selected. Inspecting its source helps locate the document that needs to be opened and tested separately.

Opening the iframe's source in its own tab lets axe and the Rendering setting work on it directly.

> 💡 ⚠ **Note:** axe-core does scan *same-origin* and most cross-origin iframes
>
> when they are loaded and visible, so a full scan usually includes iframe content. The new-tab trick is needed when the iframe's **interactive** **states** (menus, pop-ups) can't be kept open, or when the iframe is blocked from injection. Remember to also check the iframe *itself*: every `<iframe>` needs a `title` (WCAG 4.1.2).

**Summary of the four flows:** ① Full page scan → ② open & scan hidden components → ③ tick "Emulate a focused page" for dropdowns that close → ④ open iframe content in a new tab. Once these are done, the automated part is complete.

### 3.6 How a success criterion is shown in axe Auditor \[16:11 – 17:15]

Each checklist link opens Deque **axe Auditor** ( `axeauditor.dequecloud.com` ). Each checkpoint page shows **Checkpoint Passed/Failed**, **Required Senses** (Sight, Hearing), **Overview**, **Testing Methodology** (Desktop Web / Mobile), "Things to think about", and recommended tools.

![Deque active-image checkpoint guidance](assets/session-01/s01-p22-img01.png)

> **AI image explanation (PDF page 22):** Deque axe Auditor displays the Active Images checkpoint, including its overview and testing methodology. The guidance calls for a descriptive text alternative that serves the same purpose as a linked or actionable image.

Read the Overview and the numbered Testing Methodology of every checkpoint before testing –

exceptions are listed there.

### 3.7 Section 1.1 – Text Alternatives (SC 1.1.1 Non-text Content, Level A) \[17:15 – 24:00\]

**Rule:** every non-text element that carries meaning ( `<img>` , `<svg>` , `role="img"` , `<input` `type="image">` , `<area>` , icon fonts, charts, CAPTCHA, audio/video) must have a **text** **alternative** that serves the same purpose. Purely decorative images must be **hidden** from assistive technology.

Deque splits 1.1.1 into 8 checkpoints. First learn the image types:

| Checkpoint | Image type | How to recognise it | What correct looks like |
| --- | --- | --- | --- |
| **1.1.1.a Active**<br>**Images** | Image that is<br>clickable/interactive<br>(inside a link or<br>button) | HackerRank logo →<br>takes you to Home;<br>avatar icon → opens<br>menu | Alt describes the<br>**destination/action**, not<br>the picture:<br>`alt="HackerRank Home"` |
| **1.1.1.b**<br>**Informative**<br>**Images** | Image that conveys<br>information not<br>given in text | If the Google<br>Calendar/Outlook<br>buttons only said<br>"Link", the logos<br>would be the only clue | Short alt conveying the<br>information: `alt="Google`<br>`Calendar"` |
| **1.1.1.c Complex**<br>**Images** | Graphs, charts,<br>diagrams, maps | Data can't fit into ~150<br>characters | Short alt + a **long**<br>**description** (data table,<br>text below, `aria-`<br>`describedby` ) |
| **1.1.1.d**<br>**Decorative**<br>**Images** | Images that add<br>nothing because<br>text already says it | The calendar/Outlook<br>logos *next to* buttons<br>labelled "Google<br>Calendar"/"Microsoft<br>Outlook" | `alt=""` (empty) or<br>`aria-hidden="true"` /<br>`role="presentation"` ,<br>so screen readers skip<br>them |
| **1.1.1.e CSS**<br>**Images** | Background images<br>set in CSS | `background-image:`<br>`url(…)` | If informative, provide<br>text another way<br>(visually hidden text); if<br>decorative, nothing<br>needed |
| **1.1.1.f Input**<br>**Type Images** | `<input`<br>`type="image">` used<br>as a submit button in<br>a form | Image submit button | `alt` describing the<br>action: `alt="Search"` |
| **1.1.1.g**<br>**CAPTCHA** | "Prove you're<br>human" tests | Distorted text images | Alt describing the<br>purpose ("CAPTCHA:<br>type the characters<br>shown") **and** an<br>alternative in a different<br>modality (audio<br>CAPTCHA, email<br>verification) |
| **1.1.1.h Audio or**<br>**Video** | Media files | `<video>` , `<audio>` | A text alternative that at<br>least **identifies** the<br>media<br>(title/label/heading) |

![Calendar integrations popover](assets/session-01/s01-p24-img01.png)

> **AI image explanation (PDF page 24):** A popover titled “Schedule Interviews From Your Calendar” offers Google Calendar and Microsoft Outlook options with their logos. These are concrete examples for checking the accessible names and purposes of functional images.

The Calendar Integrations pop-up was the presenter's example. Because the buttons already say "Google Calendar" and "Microsoft Outlook", the logos are decorative (should be `alt=""` ). If the

buttons only said "Link", the logos would be informative and need alt text.

![Deque CAPTCHA text-alternative checkpoint](assets/session-01/s01-p25-img01.png)

> **AI image explanation (PDF page 25):** The CAPTCHA checkpoint explains the need for a description of the CAPTCHA’s purpose and an alternative method using another sensory modality. The screenshot distinguishes this from supplying the answer as an image’s alternative text.

CAPTCHA checkpoint: needs a text alternative describing its purpose and an alternative form

using a different sense.

**How it was tested in the video:** the presenter says these 1.1 checkpoints are "taken care of by axe" – run the scan, and if axe reports e.g. "Images must have alternate text" on the logo, decide which of the 8 categories it belongs to (logo is clickable → **Active Images**) and mark that row **Fail**, copying the axe message into Issues Reported.

> 💡 ⚠ **Note – what axe can and can't do for 1.1.1:** axe **finds missing** alt
>
> attributes ( `image-alt` , `svg-img-alt` , `input-image-alt` , `role-img-alt` , `area-alt` ). It **cannot** decide whether an image is decorative or informative, whether the alt text is accurate ("logo.png", "image", "click here" all pass axe), or whether a complex chart has a long description. So for every image you still do a **manual check**:
>
> 1. Inspect each image (right-click → Inspect) and read its `alt` / `aria-` `label` .

> 2. Ask: "If the image disappeared, would a user lose information or an action?" Yes → needs meaningful alt. No → must be `alt=""` .
>
> 3. For links/buttons, alt must describe the **destination/action**.
>
> 4. Use the W3C **alt decision tree**: [https://www.w3.org/WAI/tutorials/images/decision-tree/](<https://www.w3.org/WAI/tutorials/images/decision-tree/>)
>
> Also note: in axe Auditor, checkpoints **1.1.1.e CSS Images** and **1.1.1.f Input** **Type Images** are now marked *"This checkpoint has been deprecated"* – Deque folds them into the other image checkpoints. Keep them in the sheet if your template has them, but test them as part of active/informative images.

**The logo question** `[34:30]` : Badri asked whether the HackerRank logo is a bug. No – inspecting it shows `<a href="/work/home"><img … alt="HackerRank Logo"></a>` , so a screen-reader user hears "HackerRank Logo, link". If the alt were missing, the screen reader would read nothing useful (or the file name), and axe would have flagged it.

![Inspecting the HackerRank home page](assets/session-01/s01-p27-img01.png)

> **AI image explanation (PDF page 27):** The home dashboard appears above Chrome’s Elements panel, which highlights its welcome-message structure. This is the page used for the following welcome-video and dialog examples.

The logo has an alt attribute, so it passes 1.1.1.a. Senior improvement: since it's a link,

`alt="HackerRank home"` would describe the destination better than "Logo".

**Pass / fail examples for 1.1.1**

| Example | Result |
| --- | --- |
| `<a href="/home"><img src="logo.svg"`<br>`alt="HackerRank home"></a>` | ✅ Pass |
| `<a href="/home"><img src="logo.svg"></a>` | ❌ Fail – link has no accessible name |
| `<img src="divider.png" alt="divider line">`<br>(pure decoration) | ❌ Fail (noise) – should be `alt=""` |
| `<img src="chart.png" alt="Chart">` with no data<br>elsewhere | ❌ Fail – complex image without long<br>description |
| `<button><svg aria-hidden="true">…`<br>`</svg>Delete</button>` | ✅ Pass – icon hidden, text names<br>the button |
| `<button><svg>…</svg></button>` (icon-only) | ❌ Fail – also fails 4.1.2 Name, Role,<br>Value |

**Chandan's question – "Do we go through the list or just scan and categorise?"** `[25:16 – 27:15]` : For section 1.1 you mostly **scan, then categorise** each axe finding

into the right checkpoint row and SC (e.g. missing alt on a video thumbnail → 1.1.1.h, logo → 1.1.1.a). From section 1.3 onwards you go **checkpoint by checkpoint** manually, so categorisation becomes natural. The reason the exact category matters: developers use different fix strategies for different checkpoints, even within the same section.

### 3.8 Section 1.2 – Time-based Media \[24:22 – 33:58\]

"Time-based media" = audio, video, or audio+video ("multimedia"). Even if HackerRank has few videos, don't blindly mark these N/A – the Home page has a **"Welcome to your Home page!"** video.

![Welcome-video dialog and two axe findings](assets/session-01/s01-p28-img01.png)

> **AI image explanation (PDF page 28):** A “Welcome to your Home page!” video dialog is open over a dimmed dashboard. axe reports two issues: an unnamed frame and an ARIA dialog or alertdialog without an accessible name.

Scanning the Home page with the welcome video open: the video's iframe lacks a `title` ("Frames must have an accessible name", WCAG 4.1.2) and the modal lacks a name ("ARIA

dialog… should have an accessible name").

| Deque<br>checkpoint | WCAG SC &<br>level | Applies to | Requirement | Reality check<br>(from Deque) |
| --- | --- | --- | --- | --- |
| **1.2.1.a Text**<br>**Transcript** | 1.2.1 Audio-only<br>and Video-only | Podcasts,<br>audio clips | A **text**<br>**transcript** of all | "I can read the<br>transcript and not |
| **(Prerecorded**<br>**Audio Only)** | (Prerecorded) –<br>**A** |  | dialogue,<br>speakers and<br>essential<br>sounds | miss any important<br>audio content." |
| **1.2.1.b Text or**<br>**Audio**<br>**Description**<br>**(Prerecorded**<br>**Video Only –**<br>**No Dialogue)** | 1.2.1 – **A** | Silent videos,<br>animations | **Either** an audio<br>track<br>describing the<br>visuals **or** a text<br>description | "I can close my<br>eyes and listen…"<br>**or** "I can read the<br>text…" and miss<br>nothing |
| **1.2.2.a**<br>**Captions**<br>**(Prerecorded)** | 1.2.2 Captions<br>(Prerecorded) –<br>**A** | Recorded video<br>with sound | **Synchronized**<br>captions of<br>dialogue +<br>important<br>sounds | Captions match<br>speech and timing |
| **1.2.3.a Text or**<br>**Audio**<br>**Description**<br>**(Prerecorded**<br>**Video – with**<br>**Dialogue)** | 1.2.3 Audio<br>Description or<br>Media<br>Alternative – **A** | Recorded video<br>with dialogue | Audio<br>description **or**<br>full text<br>alternative | — |
| **1.2.4.a**<br>**Captions (Live)** | 1.2.4 Captions<br>(Live) – **AA** | Live streams,<br>webinars | Real-time<br>captions | "I can turn off the<br>volume and read<br>the captions…" |
| **1.2.5.a Audio**<br>**Descriptions**<br>**(Prerecorded)** | 1.2.5 Audio<br>Description<br>(Prerecorded) –<br>**AA** | Recorded video<br>where<br>important info<br>is **only visual** | A<br>**synchronized**<br>**audio**<br>**description** in<br>gaps in<br>dialogue (text<br>alternative<br>alone is not<br>enough) | "I can turn on<br>audio description,<br>close my eyes, and<br>not miss important<br>visual content." |

![Welcome video playing with captions](assets/session-01/s01-p30-img01.png)

> **AI image explanation (PDF page 30):** The welcome video is playing inside the modal, with captions and player controls visible. It provides the example used to discuss captions, transcripts, and the information conveyed only through visuals.

The welcome video shows captions in sync with the narrator – this is what 1.2.2 Captions

(Prerecorded) expects. Check them with the sound off.

![Deque prerecorded audio-description guidance](assets/session-01/s01-p31-img01.png)

> **AI image explanation (PDF page 31):** The Audio Descriptions (Prerecorded) checkpoint presents a methodology for deciding whether important visual information needs narration. Its “Reality Check” asks whether listening with eyes closed would miss essential visual content.

1.2.5.a: when essential information is only shown visually (e.g. a product walk-through where the narrator pauses while the screen changes), an audio description track is required at AA.

**Key points from the video:**

- **Audio only** → a transcript must exist. (Like Zoom's text transcript of a meeting.)

- **Video only** → audio description **or** text description – one of the two is enough.

- **Captions** must be **synchronised** with speech.

- **1.2.3 is marked Not Applicable** in the team's AA checklist, because Deque notes: *"If conforming to Level AA, this checkpoint is a duplicate"* – it is covered by 1.2.5.

- **1.2.4 Live vs 1.2.2 Prerecorded** – same idea, but for live content.

- **1.2.5 vs 1.2.1.b:** 1.2.1.b accepts audio *or* text; 1.2.5 requires the **audio** **description** specifically. The Home-page walk-through video (narrator pausing while screens change) is exactly the 1.2.5 scenario.

> 💡 ⚠ **Note:** 1.2.3 is a Level **A** criterion, so it is never "not applicable" in the
>
> formal sense – it is *automatically satisfied* when you meet the stricter 1.2.5 (audio description). Marking the row N/A in the sheet is the team convention; in a formal VPAT you'd mark 1.2.3 "Supports" if 1.2.5 passes. Also, **none of 1.2.x can be tested by axe** (axe has no rule that checks if captions exist or are accurate; `video-caption` was deprecated). These are **100 % manual**: play the media, watch with sound off, listen with eyes closed.

**How to test media (manual):**

1. Find every audio/video/animation on the page (including inside modals and iframes).

2. Audio-only → is there a transcript link/text near it? Does it include speaker names and sounds?

3. Video → turn on **CC**. Are captions present, accurate (not auto-generated nonsense), in sync, and do they include important sounds ("\[music\]", " \[applause\]")?

4. Turn **sound off** and watch – do you understand everything? (1.2.2)

5. **Close your eyes** and listen – do you understand everything? If not, is there an audio description track/version? (1.2.5)

6. Live content → are live captions available? (1.2.4)

7. Also check the player is keyboard operable (2.1.1) and has accessible names on play/pause/CC buttons (4.1.2) – these belong to later sections.

### 3.9 Q&A and wrap-up \[33:58 – 36:27\]

Sections 1.1, 1.2 and the four automated flows were covered; "proper" manual testing (1.3 Adaptable onwards) continues next session. The logo question (see 3.7) closed the session.

## 4. Tools shown in this session

> 💡 🔧 Full install & usage instructions for every tool (axe DevTools, Chrome
>
> DevTools, NVDA, VoiceOver, WAVE …) are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). Below are the short steps exactly as used in this session.

### 4.1 axe DevTools (browser extension) – shown in video

**What:** Deque's free accessibility checker built on axe-core; runs inside browser DevTools. Shown: Full Page Scan, Re-run scan, Total Issues breakdown (Automatic / Guided / Manual; Critical / Serious / Moderate / Minor; Best Practice), issue details with **Highlight**, **Share Issue**, "more information", **Element Location** and **To solve this problem**.

**Install (general):**

1. Chrome / Edge / Brave: open the Chrome Web Store → search **"axe DevTools** **– Web Accessibility Testing"** (by Deque Systems) → [https://chromewebstore.google.com/detail/axe-devtools-web-](<https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd>) [accessib/lhdoppojpmngadmnindnejefpokejbdd](<https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd>) → **Add to Chrome**. Edge users can also use Microsoft Edge Add-ons.

2. Firefox: [https://addons.mozilla.org](<https://addons.mozilla.org/>) → search "axe DevTools".

3. Works the same on macOS and Windows.

**Use it as in the video:**

1. Open the page under test (e.g. `hackerrank.com/work/interviews` ).

2. Open DevTools: **F12** or **Ctrl+Shift+I** (Win) / **Cmd+Option+I** (Mac). *(video)*

3. Click the **axe DevTools** tab (use » if hidden). *(video)*

4. Click **Full Page Scan** (free). You can skip the sign-up. *(video)*

5. Open each hidden component and click **Re-run scan**. *(video)*

6. Click an issue → **Highlight** to see the element; read the element location and the fix. *(video)*

7. Copy the issue text into the Issues Reported sheet with checkpoint + SC. *(video)*

8. *(general)* Use the **Best Practices** toggle with care: best-practice findings (e.g. "All page content should be contained by landmarks") are not WCAG failures – log them as low priority or improvements.

### 4.2 Chrome DevTools – Rendering → "Emulate a focused page" – shown in video

1. DevTools → ⋮ (top-right) → **More tools** → **Rendering**. *(video)*

2. Scroll and tick **Emulate a focused page**. *(video)*

3. Open the dropdown on the page, then click axe **Re-run scan** – it stays open. *(video)* (Edge has the same option; Firefox doesn't – use Chrome for this flow.)

### 4.3 Chrome DevTools – Elements panel (iframe & alt inspection) – shown in video

1. **Elements** tab → **Ctrl+F / Cmd+F** → search `iframe` . *(video)*

2. Copy the `src` URL or right-click it → **Open in new tab**. *(video)*

3. Right-click any image on the page → **Inspect** to see its `alt` . *(video – logo)*

### 4.4 Google Sheets – "79 – Accessibility Checklist Sample Report" – shown in video

Internal team sheet (credentials/access to be shared by the presenter). Tabs: A11y Checklist, Issues Reported, Open Issues at SignOff.

### 4.5 Deque axe Auditor – shown in video

Deque's paid manual audit platform ( `axeauditor.dequecloud.com` ); requires an enterprise login. Used here only to read each checkpoint's **Overview / Testing** **Methodology / Reality check**. If you don't have access, use the free equivalents: WCAG "Understanding" docs ([https://www.w3.org/WAI/WCAG21/Understanding/](<https://www.w3.org/WAI/WCAG21/Understanding/>)) and Deque University checklists ([https://dequeuniversity.com/checklists/web/](<https://dequeuniversity.com/checklists/web/>)).

### 4.6 W3C resources – shown in video

- WCAG Quick Reference: [https://www.w3.org/WAI/WCAG21/quickref/](<https://www.w3.org/WAI/WCAG21/quickref/>) (filter by version/level using **Filter**).

- WCAG 2.1 full spec: [https://www.w3.org/TR/WCAG21/](<https://www.w3.org/TR/WCAG21/>)

- WAI Images Tutorial: [https://www.w3.org/WAI/tutorials/images/](<https://www.w3.org/WAI/tutorials/images/>)

### 4.7 Mentioned only

- **Screen readers** (to hear alt text) – covered in later sessions: NVDA (free, Windows: [https://www.nvaccess.org/download/](<https://www.nvaccess.org/download/>)), VoiceOver (built into macOS: **Cmd+F5**).

- **Zoom transcripts** – an everyday example of a text transcript.

## 5. How to test it yourself – step-by-step checklist

**Automated (every page):**

Open the page, DevTools → axe DevTools → **Full Page Scan**; note the issue count.

Tick **Rendering** → **Emulate a focused page**.

List every hidden component (dropdowns, filters, menus, modals, tooltips, tabs, accordions, date pickers, error states).

Open each one → **Re-run scan** → record new issues.

Search Elements for `iframe` ; for each important iframe open its `src` in a new tab and scan it there (including its menus).

For each issue: Highlight → screenshot → copy rule name + element → map to checkpoint + SC.

**1.1 Text Alternatives (manual check on top of axe):**

Inspect every `<img>` , `<svg>` , icon, logo, avatar.

Classify: active / informative / decorative / complex / CSS / input-type / CAPTCHA / media.

Active → alt names the destination/action.

Informative → alt conveys the same info, concisely (&lt; ~150 chars).

Decorative → `alt=""` or `aria-hidden="true"` .

Complex → short alt + long description available.

CAPTCHA → purpose described + alternative modality.

No alt text like "image", "icon", file names or duplicated adjacent text.

**1.2 Time-based Media:**

Inventory all audio/video.

Audio-only → transcript (1.2.1).

Video-only → audio track or text description (1.2.1).

Video with audio → accurate, synced captions (1.2.2).

Visual-only info → audio description (1.2.5); mark 1.2.3 per team convention.

Live → live captions (1.2.4).

Media iframe has a `title` .

**Sheet:**

Mark each checkpoint Pass / Fail / N/A with a QA comment explaining why.

Log each failure in Issues Reported with page, module, checkpoint, description, screenshot/video.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Logo link image has<br>no alt | 1.1.1 (A), 2.4.4 (A) | Critical | `[A11y][1.1.1.a] HackerRank`<br>`logo link in header has no`<br>`text alternative – screen`<br>`readers announce "link"`<br>`only` |
| Icon-only button (e.g.<br>kebab ⋮, filter) has no<br>name | 1.1.1 / 4.1.2 (A) | Critical | `[A11y][4.1.2] Filter icon`<br>`button on Interviews list`<br>`has no accessible name` |
| Decorative logos<br>announced ("Google<br>Calendar image,<br>Google Calendar<br>button") | 1.1.1 (A) | Minor | `[A11y][1.1.1.d] Decorative`<br>`calendar logos in Calendar`<br>`Integrations pop-up are`<br>`not hidden from screen`<br>`readers` |
| Alt text is a file name<br>("img\_23.png") | 1.1.1 (A) | Serious | `[A11y][1.1.1.b]`<br>`Informative image on Home`<br>`has meaningless alt`<br>`"img_23.png"` |
| Chart with no data<br>alternative | 1.1.1 (A) | Serious | `[A11y][1.1.1.c] Candidate`<br>`score chart has no long`<br>`description or data table` |
| Video iframe has no<br>`title` | 4.1.2 (A) | Serious | `[A11y][4.1.2] Welcome`<br>`video iframe on Home page`<br>`has no accessible name` |
| Modal dialog has no<br>accessible name | 4.1.2 (A) – best<br>practice in axe | Moderate | `[A11y] "Welcome to your`<br>`Home page" dialog has no`<br>`aria-labelledby/aria-label` |
| listbox without option<br>children | 1.3.1 (A) | Critical | `[A11y][1.3.1] "Created in"`<br>`date-range dropdown:`<br>`role=listbox lacks`<br>`role=option children` |
| Video has no captions | 1.2.2 (A) | Critical | `[A11y][1.2.2] Welcome`<br>`video has no synchronized`<br>`captions` |
| Captions out of sync /<br>auto-generated errors | 1.2.2 (A) | Serious | `[A11y][1.2.2] Captions in`<br>`product tour video lag 4 s`<br>`and mis-transcribe product`<br>`names` |
| Audio clip with no<br>transcript | 1.2.1 (A) | Serious | `[A11y][1.2.1.a] Interview`<br>`instructions audio has no`<br>`text transcript` |
| Walk-through video<br>relies on visuals only | 1.2.5 (AA) | Serious | `[A11y][1.2.5] Home tour`<br>`video conveys steps only`<br>`visually; no audio`<br>`description` |
| Webinar has no live<br>captions | 1.2.4 (AA) | Serious | `[A11y][1.2.4] Live webinar`<br>`stream has no real-time`<br>`captions` |

**Good bug report template (use for every issue):**

```
Title: [A11y][<checkpoint/SC>] <component> <problem> on <page
>
Page / URL: https://www.hackerrank.com/work/interviews
Module: Interviews > Interview List > Filter
Checkpoint: 1.1.1.a Alternative Text (Active Images)   SC: 1.
1.1 Non-text Content (A)
Found by: axe DevTools Full Page Scan (after opening the filt
er menu)  / Manual
Steps:
 1. Log in, open Interviews.
 2. Click the filter icon.
 3. Run axe DevTools scan (Emulate a focused page ON).
Actual: <element> has no accessible name; NVDA reads "butto
n".
Expected: Button announces "Filter interviews, button".
Element: <button class="..."><svg>…</svg></button>
Impact: Blind screen-reader users cannot identify the contro
l.
Severity: Critical
Suggested fix: Add aria-label="Filter interviews" to the butt
on; add aria-hidden="true" to the svg.
Attachments: screenshot / video link
```

## 7. Interview / revision questions

1. **What does WCAG stand for and who publishes it?** Web Content Accessibility Guidelines, by the W3C's Web Accessibility Initiative (WAI).

2. **What are the four POUR principles?** Perceivable, Operable, Understandable, Robust.

3. **What does "WCAG 2.1 AA conformance" mean?** The content meets every Level A and Level AA success criterion of WCAG 2.1 (50 criteria).

4. **Difference between a success criterion and a Deque checkpoint?** An SC is the official WCAG rule (e.g. 1.1.1); a checkpoint is Deque's smaller practical test

derived from it (e.g. 1.1.1.a Active Images). 50 SCs → 79 checkpoints.

5. **Name the four axe DevTools scan flows.** Full page scan; scan hidden components after opening them; use "Emulate a focused page" so menus stay open; open iframe content in a new tab and scan it.

6. **Why is "Emulate a focused page" needed?** Some components close on blur; clicking the axe button moves focus into DevTools and closes them before the scan.

7. **Decorative vs informative image – how do you decide and what's the correct** **markup?** If removing it loses information/function, it's informative (needs alt); if adjacent text already conveys it or it's purely visual, it's decorative ( `alt=""` ).

8. **What should the alt of a logo that links to the home page say?** The destination, e.g. "HackerRank home" – not "logo image".

9. **Captions vs transcript vs audio description?** Captions = synced text of speech/sounds (for Deaf users); transcript = full text version (audio-only content, also helps deaf-blind); audio description = narration of visual information (for blind users).

10. **Why is 1.2.3 marked N/A when testing to AA?** Because 1.2.5 (AA) requires

audio description, which also satisfies 1.2.3 – Deque treats it as a duplicate at AA.

11. **Can axe tell you if alt text is good?** No – it only detects missing/empty-

where-not-allowed alternatives. Quality is a manual judgement.

## 8. 🧪 Hands-on task

**Objective:** Practise the four automated scan flows and manually classify images and media, then log findings like a professional.

**Sites to test:**

- **Deque Mars Commuter demo** (deliberately inaccessible): [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>)

- **W3C BAD – Before page** (inaccessible home page): [https://www.w3.org/WAI/demos/bad/before/home.html](<https://www.w3.org/WAI/demos/bad/before/home.html>) (compare with the fixed version: [https://www.w3.org/WAI/demos/bad/after/home.html](<https://www.w3.org/WAI/demos/bad/after/home.html>))

- **Deque Dream demo** (more images/media to classify): [https://dequeuniversity.com/demo/dream](<https://dequeuniversity.com/demo/dream>)

- **W3C WAI Perspective videos** (media with captions/audio description, to see "good"): [https://www.w3.org/WAI/perspective-videos/](<https://www.w3.org/WAI/perspective-videos/>)

- **BBC** (real site with menus, video): [https://www.bbc.com](<https://www.bbc.com/>)

**Tools:** Chrome, axe DevTools extension, DevTools Elements + Rendering, a copy of the bug template above (Google Sheet or Notion table).

**Steps:**

1. **Mars demo – Flow 1:** run Full Page Scan; record the total and the top 5 rule names.

2. **Flow 2:** open hidden content (e.g. the "Passengers" dropdowns, date pickers, tabs, the video modal). Re-run after each one. Record how many *new* issues appear.

3. **Flow 3:** tick Rendering → *Emulate a focused page*; open a dropdown that closes when you click elsewhere and re-scan. Note any difference.

4. **Flow 4:** Elements → search `iframe` . For each iframe, note whether it has a `title` ; open one `src` in a new tab and scan it.

5. **Image audit (BAD Before page):** list every image in a table: *Image | Type* *(active/informative/decorative/complex) | Current alt | Correct? | Suggested* *alt*. Do at least 10 images, including the logo and any image links.

6. **Media audit:** on the Mars demo and a BBC video, check captions (sound off), transcript, audio description. Compare with a WAI Perspective video, which has captions and an audio-described version.

7. Log at least **8 bugs** using the template (title format `[A11y][SC] …` ), each with SC number + level, severity, and fix.

**What to look for / expected-finding hints:** images with missing or meaningless alt (file names, "spacer"), image links with no name, decorative images with wordy alt, iframes with no title, a video without captions or audio description, listbox/menu ARIA errors that only show when the menu is open.

**Deliverable:** (a) a table "Flow | Issues before | Issues after | New rules found"; (b) the image classification table; (c) 8+ bug reports.

**Time estimate:** 2–2.5 hours.

✅ **You are done when…**

- You can explain, with your own numbers, why a single full-page scan was not enough.

- Every image in your table has a type and a justified alt decision.

- Every bug has a checkpoint/SC, level, severity, steps, actual vs expected and a fix.

- You found at least one issue that axe could **not** find (e.g. a bad but present alt text, or missing captions).

## 9. Key takeaways

- Think like the four user groups (visual, hearing, motor, cognitive) – it answers most checklist doubts.

- HackerRank's target is **WCAG 2.1 AA = 50 success criteria**, tested through **Deque's 79 checkpoints** in the team Google Sheet.

- Every bug must be logged with its **checkpoint and success-criterion number** – developers fix by SC.

- An axe scan is only complete after all **four flows**: full page, hidden components, *Emulate a focused page*, iframes in a new tab.

- Only the full-page scan can be automated; the other flows and all quality judgements are manual.

- **1.1.1:** classify each image; meaningful images need meaningful alt, decorative images need `alt=""` ; axe only catches *missing* alt.

- **1.2.x:** transcripts for audio, captions for video sound, audio description for visual-only info – all tested manually by watching with sound off and listening with eyes closed.
