<!-- Converted from: Session 10 – Section 508 & EN 301 549 (the legal s 409a50e0dca381248b7ff4cf5b705899.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 10 – Section 508 & EN 301 549 (the legal standards on top of WCAG)

> 💡 🎯 **What you will learn:**
>
> - What **Section 508** (US) and **EN 301 549** (EU) are, and how they differ from **WCAG**: laws and procurement standards versus guidelines
>
> - Why a product that passes **WCAG 2.2 AA** already passes most of 508 and EN 301 549, and which few items still need their own testing
>
> - How the team's **"Section 508 & EN standards"** tab works: Review Checkpoint, Requirement, How to Test, Example, Retest Need, "Is it new?"
>
> - What is extra in 508/EN: **caption synchronisation**, **real assistive-** **technology testing**, **accessible help/support channels**, **embedded** **widgets exposing name/role/state**, and the **VPAT/ACR** deliverable
>
> - The team's screen-reader strategy (VoiceOver in depth, NVDA as a smoke test), and how **hidden components** and **target size** are defined for the axe scan phase
>
> 🎥 Source: `A11ySession10.mp4` · Duration 46:13 · Presenter: Sathwika (questions from Chandan, Vinuthana, Manasa and Sarthak)

> 💡 📚 **Before you start:** if WCAG, success criterion, screen reader or ARIA
>
> are new words, read 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) first.

> Install steps for every tool are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). The WCAG A/AA matrix and screen-reader shortcuts are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>). The axe scan workflow this session refers to is in **Session** **08 - axe DevTools Hands-on, Full and Partial Page Scans**.

## 1. Session summary

Up to this session the team had learned to test HackerRank for Work (HRW) end to end against **WCAG 2.2 Level AA**, with automated **axe DevTools** scans and manual testing. This session adds the two **legal standards** that customers ask about. **Section 508** is the US federal procurement law. **EN 301 549** is the European standard behind the European Accessibility Act. Sathwika explains that WCAG is a set of *guidelines*, while 508 and EN 301 549 are *legal or procurement* *requirements* that point back to WCAG. Section 508 requires WCAG **2.0** AA and EN 301 549 requires WCAG **2.1** AA, so testing against WCAG 2.2 AA already covers both web baselines. Out of the many 508 and EN rules, she picked the ones that apply to a website: seven 508 items and seven EN clauses. She put them in a new **"Section 508 & EN standards"** tab of the sample accessibility report. For each item the tab gives the requirement, how to test it, a pass/fail example, whether a retest is needed, and whether it is new compared with WCAG 2.2 AA. Her verdict: most items are already covered by the 79-checkpoint WCAG audit. The new work is (1) **captions that are accurate and synchronised**, plus keyboard-operable media players; (2) real **screen-reader usability** checks, not just correct markup; (3) **help pages, FAQs, chat and contact forms** must be accessible too; and (4) a **VPAT/ACR** document at the end. Electronic documents (PDFs) and "preservation of accessibility" are postponed to the next session; Session 11 later marks them out of scope. The last 20 minutes cover screen- reader choice (VoiceOver thoroughly, NVDA as a smoke test through LambdaTest), the definition of a **hidden component** for partial axe scans, the 24×24 px **target size** rule, and the deadline to finish the axe scan phase that week.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **WCAG** | *Web Content Accessibility Guidelines* from<br>the W3C. A technical standard of testable<br>**success criteria** at levels A, AA and AAA.<br>Versions 2.0 (2008), 2.1 (2018), 2.2 (2023). | "We test against WCAG<br>2.2 AA." |
| **Success**<br>**criterion (SC)** | One numbered, testable WCAG rule. | SC 1.2.2 *Captions*<br>*(Prerecorded)*, Level A |
| **Section 508** | Section 508 of the US **Rehabilitation Act**<br>(1973, refreshed in 2017/2018). US federal<br>agencies must buy and build **ICT** that is<br>accessible. Its technical rules (the "Revised<br>508 Standards") include WCAG 2.0 A + AA<br>*by reference*. | A US government<br>customer asks<br>HackerRank for a 508<br>compliance report<br>before buying. |
| **ICT** | *Information and Communication*<br>*Technology*: websites, software,<br>documents, hardware, phones, kiosks. | HackerRank's web app<br>is ICT. |
| **EN 301 549** | The European standard for ICT accessibility<br>(published by ETSI/CEN/CENELEC). Version<br>3.2.1 (2021) is the one in force. Clause 9<br>(Web) requires WCAG 2.1 AA. It underpins<br>the **European Web Accessibility Directive**<br>and the **European Accessibility Act (EAA)**,<br>which applies to many private-sector<br>products and services from 28 June 2025. | An EU customer asks for<br>EN 301 549<br>conformance. |
| **Clause** | How EN 301 549 numbers its requirements,<br>like WCAG's SC numbers. | Clause 9 Web, Clause 11<br>Software, Clause 12<br>Documentation and<br>support services |
| **Assistive**<br>**technology (AT)** | Hardware or software that disabled people<br>use to operate computers. | Screen readers<br>(VoiceOver, NVDA,<br>JAWS), screen<br>magnifiers (ZoomText,<br>macOS Zoom), speech<br>input (Voice Control,<br>Dragon), switch devices |
| **Accessibility API** | The operating system's channel that<br>exposes every control's **name, role, state**<br>**and value** to AT. The browser builds an<br>**accessibility tree** from the HTML/ARIA and<br>publishes it through this API. It is *not* a<br>backend web-service API. | macOS: NSAccessibility<br>(AX API); Windows: UI<br>Automation / MSAA /<br>IAccessible2; Linux:<br>ATK/AT-SPI |
| **Name / Role /**<br>**Value / State** | What AT needs to know about a control:<br>what it is called (name), what kind of thing it<br>is (role), its current setting (value) and its<br>condition (state). | "Created in, Last 6<br>months, pop-up button,<br>collapsed" |
| **VPAT** | *Voluntary Product Accessibility Template*. A<br>blank template from the **ITI** (Information<br>Technology Industry Council, [itic.org](<http://itic.org/>)).<br>Current version **2.5**, in WCAG, 508, EU and<br>INT (international, all three) editions. | You download "VPAT 2.5<br>INT". |
| **ACR** | *Accessibility Conformance Report*. The<br>**filled-in** VPAT: for each criterion it states<br>*Supports / Partially Supports / Does Not*<br>*Support / Not Applicable* with remarks. | "HackerRank for Work –<br>ACR, Dec 2025" |
| **Captions vs**<br>**transcript vs**<br>**audio**<br>**description** | **Captions** are synchronised on-screen text<br>of the speech and important sounds. A<br>**transcript** is a separate text version, the<br>only option for audio-only content. **Audio**<br>**description** is a narration of important<br>visual information. | A product demo video<br>needs captions *and* (if<br>visuals carry meaning)<br>audio description. |
| **Hidden**<br>**component** | The team's term: UI that is not visible when<br>the page loads and appears **on the same**<br>**URL** after an action (dropdown, filter, menu,<br>modal). It needs a separate **partial axe scan**<br>while open. | The "Delete interview"<br>confirmation modal |
| **LambdaTest** | A cloud service that gives you remote<br>Windows/macOS machines and browsers.<br>The team uses it to run NVDA from a Mac. | NVDA smoke test on a<br>Windows VM |
| **Smoke / sanity**<br>**test** | A quick, shallow check that nothing is badly<br>broken, as opposed to a thorough test. | "NVDA can reach and<br>operate every control on<br>the page." |

## 3. In-depth notes

### 3.1 WCAG vs Section 508 vs EN 301 549 \[00:00\]–\[02:12\]

Sathwika opens by placing the three documents relative to each other:

- **WCAG** is a set of *guidelines*: it tells you **how** to make and test web content accessibly.

- **Section 508** and **EN 301 549** are *laws or legally referenced standards*. They say that ICT content "needs to be accessible at any cost for all the users". To define "accessible", they point back to WCAG.

- Both legal standards cover much more than websites: hardware, telephony, kiosks, authoring tools. The team kept only the items that apply to a **web** **application**. That gave **7 items for Section 508** and **7 clauses for EN 301 549** `[02:03]` .

> 💡 💡 **Senior tester view – the legal map you should carry in your head**

| Standard | Region / who it<br>binds | What it requires for<br>the web | Typical<br>customer<br>question |
| --- | --- | --- | --- |
| **WCAG 2.2 AA** | Global de-facto<br>technical standard | 55 success criteria<br>at A + AA (2.2<br>removed 4.1.1<br>Parsing) | "Do you meet<br>WCAG 2.1/2.2<br>AA?" |
| **Section 508**<br>(Revised 508<br>Standards, 36<br>CFR Part 1194) | US federal agencies<br>and their vendors | WCAG **2.0** A + AA<br>for web content<br>(E205.4) plus<br>software, AT<br>interoperability,<br>captions controls<br>and support<br>documentation<br>chapters | "Send us your<br>508 VPAT/ACR." |

> **ADA** (Americans US private sector, No technical rule in Legal risk, not a with Disabilities through lawsuits the law; courts and document

| Standard | Region / who it<br>binds | What it requires for<br>the web | Typical<br>customer<br>question |
| --- | --- | --- | --- |
| Act) |  | the DOJ point to<br>WCAG 2.1 AA | request |
| **EN 301 549**<br>**v3.2.1** | EU public sector<br>(Web Accessibility<br>Directive) and,<br>through the<br>**European**<br>**Accessibility Act**,<br>many private<br>products and<br>services from 28<br>June 2025 | Clause 9 = WCAG<br>**2.1** A + AA; plus<br>clauses 10 (non-<br>web documents), 11<br>(software), 12<br>(documentation &<br>support) | "Are you EAA /<br>EN 301 549<br>compliant?" |

> The practical rule: **test once against WCAG 2.2 AA, report three times** (WCAG, 508, EN). This works because 2.2 AA is a superset of 2.1 AA and 2.0 AA, apart from the removed 4.1.1 Parsing. For 508 and EN reports you still mark 4.1.1, usually as "Supports" because modern browsers handle parsing errors.

### 3.2 Why WCAG 2.0 AA appears when we already test 2.2 AA

`[02:18]–[06:44]` The first 508 row says **"Website must conform to WCAG 2.0 AA – you already** **meet this via WCAG 2.2 AA."** Chandan asks why 2.0 is listed at all if the team already covers the newer version.

Sathwika's answer, cleaned up:

1. The W3C first published **WCAG 2.0** with three levels. **A** is basic accessibility, **AA** is intermediate (what laws require) and **AAA** is advanced. Later versions **2.1** and then **2.2** added new criteria. 2.2 removed only one, 4.1.1 Parsing.

2. Companies should follow the **latest** version (2.2), so HackerRank targets **2.2** **AA**.

3. Section 508 itself only *requires***2.0 AA**. The row exists so the **508 audit report** (the ACR) can say "E205.4 / WCAG 2.0 AA: Supports". Covering 2.2 AA covers

2.0 AA automatically.

4. Chandan follows up: if we only targeted 2.0 this quarter, could we still claim 508? **Yes**, 508 only needs 2.0 AA.

5. How to mark it: once the WCAG checkpoints are tested (the 72 + 6 = 78 manual/automated checkpoints from the 79-item list), mark this 508 row **"Manual test – done"**. There is nothing extra to test.

> 💡 ⚠ **Note – a small correction on how versions evolve.** Sathwika said
>
> each version "cuts down two or three rules and adds two or three rules". In fact WCAG versions are **backwards-compatible supersets**. 2.0 has 38 A/AA criteria, 2.1 added 12 more (50), and 2.2 added 6 more A/AA criteria and removed 4.1.1 Parsing (55). That is why "2.2 AA ⇒ 2.1 AA ⇒ 2.0 AA" holds, which is exactly her conclusion.

![Report sections for WCAG 2.2 and Section 508](assets/session-10/s10-p08-img01.png)

> **AI image explanation (PDF page 8):** The spreadsheet lists the six added WCAG 2.2 checks and begins a Section 508 website-scope section. Result dropdowns show manual testing still to do for the listed additions.

The main checklist tab: below the WCAG 2.1 rows sit the six WCAG 2.2 additions and then the Section 508 block. Each row has a status dropdown (purple = axe scanned, grey = manual to

do).

![Section 508 and EN report checklist additions](assets/session-10/s10-p09-img01.png)

> **AI image explanation (PDF page 9):** The report expands Section 508 into web content, documents, multimedia, assistive-technology compatibility, support, embedded applications, and documentation. The EN 301 549 section begins below, showing the course’s report structure.

The 508 and EN 301 549 rows at the bottom of the checklist. Each one is tracked with the same

"Manual Test – To do" status as the WCAG checkpoints.

### 3.3 The "Section 508 & EN standards" tab \[06:54\]–\[07:58\]

For WCAG checkpoints the team uses Deque's **axe Auditor** articles (login required), which explain each checkpoint. For 508 and EN there is no such tool, and the official texts are long and hard to read. So Sathwika wrote **one table** in a separate tab of the sample report, **"Section 508 & EN standards"**, and asked everyone to use only this tab when testing these items.

Columns of the tab:

| Column | What it holds |
| --- | --- |
| **Review Checkpoint** | Item ID and name, e.g. `E205.4 – Multimedia` |
| **Requirement / Meaning** | One plain sentence about what is required |
| **How to Test (Expanded)** | Numbered steps (1, 2, 3) |
| **Example (Fail / Pass)** | A ❌ failing and a ✅ passing example |
| **Retest Need** | 🔴 *Must Test*, 🟠 *Partial Retest*, ❌ *No* (already<br>covered), 🔴 *Must Prepare* (documents) |
| **Is it new apart from WCAG 2.2**<br>**AA? If yes, why** | ❌ already covered / ⚠ partially new / ✅ yes |
| **Comments** | Clarifications, e.g. what "accessibility API" means |

![Section 508 testing matrix](assets/session-10/s10-p10-img01.png)

> **AI image explanation (PDF page 10):** The matrix places each review checkpoint beside its meaning, expanded test procedure, and pass/fail example. It provides practical audit notes for web content, documents, multimedia, support, embedded software, and reporting.

The seven Section 508 rows. Electronic Documents is highlighted yellow because it was parked

for the next session; Session 11 makes it out of scope.

![Retest and new-work columns in the matrix](assets/session-10/s10-p11-img01.png)

> **AI image explanation (PDF page 11):** The right-hand columns add pass/fail examples, retest needs, and notes about work beyond the existing WCAG audit. Coloured entries distinguish checks needing preparation, full testing, or partial retesting.

The "Is it new?" column is the useful one: it tells you what 508 adds beyond WCAG 2.2 AA for

each row, so you don't test the same thing twice.

> 💡 ⚠ **Note – the item numbers in the sheet are simplified.** The sheet's
>
> labels (E205.2, E205.4 Multimedia, E207, E501.6, E503, E202 VPAT) are a working shorthand, not the exact numbering of the Revised 508 Standards. If you write a formal ACR, use the official references:
>
> - **E205.4** – electronic content must conform to **WCAG 2.0 A/AA** (this is the "web content" row).
>
> - **Chapter 5 Software**: **502** *Interoperability with Assistive Technology* (502.3 accessibility services: name, role, state, value through the platform API); **503** *Applications* (503.4 *User controls for captions*

> *and audio description*); **504** *Authoring tools* (504.2.1 *Preservation of* *information provided for accessibility in format conversion*).
>
> - **Chapter 6 Support Documentation and Services**: **602** *Support* *documentation*, **603** *Support services*.
>
> - **E202** is actually *General Exceptions* in the official text. The VPAT/ACR is the **reporting format** for 508, not a numbered requirement.
>
> The *content* of each row is correct. Only the reference numbers change in a formal report.

### 3.4 E205.4 Multimedia: captions that are accurate and synchronised \[07:58\]–\[11:21\]

**What 508 brings in overall** `[07:58]` : compared with page-level WCAG testing, 508 moves attention to the **"scope items"** a page links to or embeds: **PDFs, Word** **docs, PowerPoints and videos**.

**Requirement (from the sheet):** *Videos and audio must include captions,* *transcripts and audio descriptions. The player must be keyboard accessible.*

**How to test (sheet + presenter):**

1. Find every **video with audio**. Example: the HackerRank for Work home page used to have an explainer video. Check that **captions exist, are accurate** (they match the English speech) and are **synchronised** (they appear at the same time as the speech).

2. For **audio-only** files, confirm a **text transcript** is available.

3. For **visual-only** video (no soundtrack), check for an **audio description track** or a text alternative.

4. Test **player controls with the keyboard**: Tab to play/pause, volume, captions (CC) toggle and full screen; operate them with Enter/Space.

**What is new compared with WCAG?** `[10:01]` : the sheet says *"Partially new –* *WCAG covers captions presence, but Section 508 requires testing keyboard*

*control and caption synchronisation."* So the team will additionally check **accuracy** **and sync**, and that the **caption/AD controls** can be operated.

> 💡 ⚠ **Note – WCAG already expects accurate, synchronised captions.**
>
> WCAG defines *captions* as "**synchronized** visual and/or text alternative for both speech and non-speech audio". Captions that drift or are auto- generated nonsense fail **1.2.2 Captions (Prerecorded)** already. Keyboard-operable players are covered by **2.1.1 Keyboard**. What 508 really adds is **503.4**: the caption and audio-description controls must be offered **at the same menu level as volume or program selection**, so users don't have to dig for them. Testing it the team's way is still right. Just know where each rule lives when you cite it in a bug.

**Applicability on HRW** `[33:24]` : very few HRW pages have video, so this row is usually *Not Applicable*. When a page does have media (marketing pages, onboarding videos, help-centre videos), test it fully.

**Pass/fail examples:**

- ❌ A marketing video autoplays with no captions; a sighted Deaf user gets nothing from the voice-over.

- ❌ Captions exist but run 4 s behind the speech, or are auto-generated with wrong product names ("hacker rang").

- ❌ The CC button can't be reached with Tab, or has no accessible name ("button").

- ✅ A training video with accurate captions and Play/Pause and CC operable with the keyboard; the screen reader announces "Captions, toggle button, pressed".

### 3.5 E207 Assistive Technology compatibility and the team's screen-reader strategy \[11:21\]–\[22:16\]

**Requirement:** *the website must work with assistive technologies: screen readers,* *magnifiers, speech input.*

Sathwika explains **assistive technology**: VoiceOver, JAWS and NVDA are screen readers, and there are also tools that take *input* from users (for example speech input). The numbering in the sheet follows the official 508 document. Many other 508 rows exist but don't apply to a website.

**What the team will do** `[12:17]` :

- Two screen readers: **VoiceOver** (macOS) for **thorough end-to-end testing**, and **NVDA** (Windows) for a **high-level smoke test** only. **JAWS is not tested.**

- Expectation: name, role, value and state are announced properly.

**Q&A on screen-reader choice** `[12:57]–[17:47]` :

- *Vinuthana: aren't JAWS and NVDA the most used? Why VoiceOver?* Sathwika agrees JAWS and NVDA are the most used, then VoiceOver. VoiceOver is still fine: an issue found with one screen reader is almost always the same underlying code defect, the developer fixes the code, and the fix serves every screen reader. VoiceOver was chosen because **everyone on the team has a** **Mac**.

- Real example: Deque had tested about **50% of URLs with NVDA**, while the internal team tested with VoiceOver. On the Library page both teams logged *the same issue* ("so-and-so is not announced"). Developers reproduced it with whichever reader the reporter used, and the fix was the same.

- **How NVDA will be run:** through **LambdaTest** (a remote Windows machine). The goal is only to confirm no **blocker** with NVDA, not to verify every announcement. If LambdaTest's NVDA doesn't work, contact Sathwika or Geetha, who have Windows machines with NVDA installed.

- *Does JAWS work on Windows only?* Not targeted, but "by default it should also work" because **fixes are made at DOM level**.

- *Do screen readers differ only by shortcut keys?* Yes, roughly. Normal keyboard navigation (Tab, Shift+Tab, Esc, arrows) is the same everywhere. Each screen reader has its **own command keys** for reading.

> 💡 ⚠ **Note – three precise corrections a senior tester should know**

> 1. **Usage data:** in WebAIM's Screen Reader User Survey #10 (2024), **JAWS and NVDA are roughly tied** as the most commonly used desktop screen readers, and **VoiceOver dominates on iOS**. Testing VoiceOver + Safari thoroughly and NVDA + Chrome/Firefox lightly is a common, defensible strategy.
>
> 2. **"Fixed in the DOM = fixed everywhere" is mostly but not always** **true.** Browser and screen-reader pairs differ in support for `aria-live` timing, `aria-describedby` , `aria-errormessage` , `role="application"` and table navigation. A defect can appear only on Chrome + NVDA. This is why at least a smoke test on a second reader matters.
>
> 3. **Read-all shortcuts:** in VoiceOver "read from here" is **VO + A** ( `Control` `+ Option + A` ), not `Command + A` . In NVDA "say all" is **NVDA + ↓** ( `Insert +` `Down Arrow` ). VoiceOver is switched on and off with `Command + F5` . Full lists are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

**What is new compared with WCAG?** `[19:35]–[22:16]` : Sathwika inspects the **Create** **Question** button in the Library page with DevTools. It is a `<button type="button">` , which should have a proper accessible name such as an `aria-label` where needed.

![Inspecting a native Create Question button](assets/session-10/s10-p16-img01.png)

> **AI image explanation (PDF page 16):** The Library page’s Create Question control is highlighted, and the Elements panel shows a button element containing its visible text. It illustrates examining native control semantics and accessible information.

Under WCAG 4.1.2 you could pass the "Create Question" button just by inspecting its markup.

Section 508 asks you to also check that a real screen reader announces it properly.

- Under **WCAG 4.1.2 Name, Role, Value**, the requirement is that the **markup** is correct. You can verify it two ways: *open DevTools and inspect* each control, or *use a screen reader*. The team chose the screen reader, but WCAG itself doesn't demand screen-reader **usability**.

- **Section 508 (502 Interoperability with AT)** goes further. The sheet says *"WCAG requires semantic markup, but 508 mandates validation with actual* *assistive technologies."* It must **work** with AT, not just be coded correctly.

- Since the team already does screen-reader passes on every page, this row is **automatically covered**. Mark it done once your VoiceOver pass is complete.

**Speech input – an open question** `[40:22]–[43:58]` : Vinuthana asks whether **speech** **input** (dictation, Voice Control, Siri) is part of the AT row. Sathwika said she had read it was not applicable to HRW, but agreed to research and confirm.

> 💡 ⚠ **Note – speech input** ***is*** **relevant to a web app, and you can test it in**
>
> **minutes.** Speech-input users rely on **visible labels matching accessible** **names** (WCAG **2.5.3 Label in Name**) and on every control being reachable without a mouse. On macOS, turn on **System Settings** → **Accessibility** → **Voice Control**, then say "Click Create Interview" or "Show numbers" and "Click 7". If saying the visible label doesn't activate the control, you have a 2.5.3 bug. The proctoring point Vinuthana raised (candidate IDE/test pages may block outside tools to prevent cheating) is a **product decision for the candidate site**. It doesn't remove the requirement from recruiter-facing HRW pages. Record such exclusions in the ACR remarks. ([Apple: Voice Control guide](<https://support.apple.com/guide/mac-help/use-voice-control-mh40719/mac>))

### 3.6 E501.6 Support Docs & Help: help channels must be accessible too \[22:16\]–\[28:09\]

**Requirement:** *Help pages, FAQs, chat and contact forms must be accessible by* *keyboard and AT.*

Key idea: 508 doesn't require you to *have* help pages. It says that **if you have** **them**, they must be accessible. Until now the team had never looked at help pages, FAQs or contact forms as part of WCAG work.

**Live examples:**

- **Pricing page FAQs** `[24:38]` ("Frequently asked questions" accordion). This page is outside the logged-in HRW flow, but its content must still be accessible: **link checkpoints** and the accordion's **expanded/collapsed state** apply.

![FAQ support content under inspection](assets/session-10/s10-p18-img01.png)

> **AI image explanation (PDF page 18):** A Frequently asked questions page displays the expanded “What are attempts?” answer above DevTools. The example connects support content with accessibility checks beyond the main application workflow.

FAQ accordions are a typical support surface. Each question must be a button that announces

"expanded/collapsed" and can be operated with Enter/Space.

- **Contact form** – the **Request Demo** form ("See HackerRank in action") with Business Email, First/Last Name, Company, Job Title, Company Size and Country dropdowns `[27:08]` . Never tested so far; with 508 it must be.

![Request-demo form](assets/session-10/s10-p19-img01.png)

> **AI image explanation (PDF page 19):** The public request-demo page contains labelled business-contact fields, dropdowns, and a privacy statement. Part of the source screenshot is covered by a dark block, but the form and its context remain visible.

The Request Demo contact form, a support/contact channel that 508 brings into scope: labels,

required-field indication, error messages and keyboard operation all apply.

**Debate – how far does this go?** `[25:29]–[27:08]` : Vinuthana points out that support links lead to the **support article site** ([support.hackerrank.com](<http://support.hackerrank.com/>), a knowledge base) and to a **"Submit a request"** ticket portal that isn't even on the [hackerrank.com](<http://hackerrank.com/>) domain. Testing every article and linked page could take a lot of time. Support articles also aren't owned by any scrum team. Sathwika agrees to **check with** **Sushil** (the manager) whether these are in scope. *(Outcome in Session 11:* *help/support URLs and articles are* ***out of scope****.)*

**What is new?** *"WCAG covers focus and forms, but 508 explicitly includes support* *channels and documentation."* The **tests themselves are normal WCAG tests** (links, headings, keyboard, screen reader, form labels). Only the **scope** grows.

> 💡 💡 **Senior tester tip:** Support surfaces that most often fail are: **third-**
>
> **party chat widgets** (focus not moved into the chat, new messages not announced, a requirement of **4.1.3 Status Messages**); **FAQ accordions**

> built from `<div onclick>` (no role, no state); and **ticket forms** with placeholder-only labels. EN 301 549 clause **12.2** (support services) also asks that support staff can communicate in an accessible way, for example by text chat or email instead of phone only.

### 3.7 E503 Software applications (embedded) and the "accessibility API" \[28:09\]–\[32:23\]

**Requirement:** *Any embedded web apps (dashboards, widgets, modals) must* *expose accessibility API info (Name, Role, State).*

- Sathwika explains **"API" in this context**: not a backend REST API, but the link between components and the screen reader. When a component and the screen reader work together properly, that is the **accessibility API** at work.

- Vinuthana suggests **Highcharts** on the **Insights** pages (third-party charts embedded in HRW). Sathwika opens **Insights** → **Test Usage** `[30:09]` and confirms these are examples, but **not the only ones**.

![Embedded analytics dashboard](assets/session-10/s10-p21-img01.png)

> **AI image explanation (PDF page 21):** A Test Usage dashboard contains navigation, date controls, charts, and a data-download button, with DevTools open below. It illustrates an embedded or complex application whose controls and updates need accessibility checks.

Third-party Highcharts charts on Insights are "embedded software". Their SVG must expose a

name, role and data to screen readers, or offer an accessible data table.

- Her main point: "embedded" here really means **dynamic / custom UI** **components**. Some buttons are coded as `<button>` and some lists as `<li>` / `<a>` , but developers also build controls from `<div>` with `role="button"` . Anything that isn't plain semantic HTML needs thorough checks. The team has always tested **all interactive components** regardless of how they're coded, so this row can be **marked done**.

> 💡 💡 **Senior tester view – how to test a custom widget in 3 minutes**
>
> 1. DevTools → Elements → select the control → **Accessibility pane**: check *Computed Properties → Name*, *Role*, and states such as `aria-` `expanded` or `aria-pressed` .
>
> 2. Tab to it: does it get focus? Do Enter/Space work? For composites (tabs, menus, sliders), do the **arrow keys** follow the [ARIA Authoring](<https://www.w3.org/WAI/ARIA/apg/patterns/button/examples/button/>) [Practices](<https://www.w3.org/WAI/ARIA/apg/patterns/button/examples/button/>) pattern?

> 3. Turn on VoiceOver: is it announced as "Name, role, state", and does a state change get announced?
>
> 4. Charts: Highcharts has an [accessibility module](<https://www.highcharts.com/docs/accessibility/accessibility-module>) that adds keyboard navigation, a screen-reader summary and a data table. If it's disabled, log a bug against 1.1.1 / 1.3.1 / 4.1.2.

The sheet's examples: ❌ *custom range slider built in JavaScript has no ARIA* *markup; screen reader says "blank"; keyboard focus cannot reach the slider*. ✅ `<input type="range" aria-label="Volume" min="0" max="100" value="30">` *, announced* *"Volume slider 30 percent"; focus ring visible; Left/Right arrows adjust the value;* *AT announces updates.*

### 3.8 E202 Documentation – VPAT / ACR \[32:23\]–\[33:11\]

- Section 508 expects a **VPAT** filled in as an **ACR**. The team already does this.

- **Not tested page by page.** Sathwika prepares the ACR **once at the end**, after all testing and remediation. On your page, mark this row **Not Applicable**.

- The sheet's steps: download the VPAT template from ITI → for each criterion record *Supports / Partially Supports / Does Not Support / Not Applicable* → attach screenshots or audit evidence.

> 💡 💡 **Senior tester view – writing a good ACR line**

| Criteria | Conformance<br>Level | Remarks and Explanations |
| --- | --- | --- |
| 1.2.2 Captions<br>(Prerecorded) (Level<br>A) | **Supports** | All product videos on recruiter pages<br>include accurate, synchronised<br>captions. |
| 2.4.2 Page Titled<br>(Level A) | **Partially**<br>**Supports** | Most pages have unique titles.<br>Exceptions: Interviews → Scorecards<br>reuses "Interviews \| HackerRank" (fix<br>planned Q1). |
| 502.3.x / 4.1.2<br>Name, Role, Value | **Partially**<br>**Supports** | Highcharts charts on Insights do not<br>expose data to screen readers; an<br>accessible data table is planned. |

> Use the latest **VPAT 2.5 INT** edition (covers WCAG, 508 and EN 301 549 in one document) from [ITI's VPAT page](<https://www.itic.org/policy/accessibility/vpat>). "Partially Supports" with honest remarks is far better than a false "Supports", because ACRs are used in procurement and legal reviews.

### 3.9 Section 508 summary \[33:11\]–\[34:47\]

| # | 508 row | What you do on your page |
| --- | --- | --- |
| 1 | Web content (WCAG<br>2.0 AA) | Nothing extra. Mark done once the WCAG 2.2 AA<br>checkpoints are tested. |
| 2 | Electronic<br>documents | Postponed. *(Session 11: out of scope.)* |
| 3 | Multimedia | Only if the page has audio/video: check captions<br>are **synchronised and accurate**, transcripts, AD<br>and keyboard-operable player. |
| 4 | AT compatibility | Mark done; covered by your screen-reader pass. |
| 5 | Support docs & help | Test help/FAQ/chat/contact forms. *(Session 11:*<br>*help/support URLs out of scope.)* |
| 6 | Software<br>applications<br>(embedded) | Mark done; covered by testing all interactive<br>components. |
| 7 | Documentation<br>(VPAT/ACR) | Mark N/A; Sathwika produces it at the end. |

Her conclusion: *"Section 508 can be easily covered; there is not much work to* *do."*

### 3.10 EN 301 549 – the European standard \[34:41\]–\[36:11\]

- EN 301 549 numbers its requirements as **clauses**, where WCAG uses success criteria and 508 uses section numbers.

- Of the **7 clauses** in the sheet, the **first six are already covered** by the WCAG + 508 work. Once 508 testing is done, mark them "covered".

- The two unique ones, **Electronic Documents** and **Clause 17 – Preservation of** **Accessibility** (exported or downloaded data must keep tags and alt text), need **Adobe Acrobat/Reader**. They were postponed to the next call *(Session* *11: both out of scope)*.

![EN standards testing matrix](assets/session-10/s10-p24-img01.png)

> **AI image explanation (PDF page 24):** The spreadsheet lists web content, software/widgets, electronic documents, documentation, support services, interoperability, and preservation of accessibility. Adjacent columns give testing steps and examples, while a dark source-image block obscures a small upper area.

The EN 301 549 rows. Green rows are already covered by WCAG/508 testing; the yellow "Preservation of Accessibility" row needs PDF/export testing and was later put out of scope.

> 💡 ⚠ **Note – official EN 301 549 v3.2.1 clause numbers.** The sheet's
>
> clause labels are a working shorthand. The official structure, which you should quote in an EU ACR, is:
>
> - **Clause 9** – Web (WCAG 2.1 A + AA, mirrored as 9.1.1.1 … 9.4.1.3)

> - **Clause 10** – Non-web **documents** (PDF, DOCX…)
>
> - **Clause 11** – **Software**, including **11.5 Interoperability with assistive** **technology** and **11.8 Authoring tools**, where **11.8.3** is *Preservation of* *accessibility information in transformations* (the "preservation" row)
>
> - **Clause 12** – **Documentation and support services** (12.1 product documentation, 12.2 support services)
>
> - Clauses 5–8 and 13 cover generic, two-way voice, video, hardware and relay/emergency services. Mostly N/A for a web SaaS product.
>
> There is no clause 16 or 17 in v3.2.1. The spreadsheet rows called "Clause 16 Interoperability with AT" and "Clause 17 Preservation" correspond to **11.5** and **11.8.3**. Source: [ETSI EN 301 549 v3.2.1 (PDF)](<https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf>).

**Overall status after this session** `[35:51]` : the 79 WCAG checkpoints, the WCAG 2.2 AA additions (covered "yesterday", in Session 09) and 508 + EN are all aligned, except the two highlighted document items. After those, the team is ready to **start manual audits**.

### 3.11 Process updates \[36:27\]–\[38:33\]

- The weekly call with Sushil will now **start with an accessibility status update**. Sathwika will publish a **Confluence page** showing each scrum team's **%** **progress**: one page for **phase 1 (automated axe scans)** by the end of the week, and another once manual testing starts.

- Raise bandwidth concerns early. The axe scan phase is "just going and clicking the scan and copy-pasting the exported results", and **57 coverage** (the target scan coverage) must be finished **by end of week**. Otherwise it collides with the manual audit starting next week. Priyanka has flagged a bandwidth issue, so extra people will be pulled in.

### 3.12 Hidden components – what needs a partial scan \[38:33\]– [40:22]

Sarthak asks what "hidden elements" means for the axe scan. Sathwika's definition:

> 💡 A **hidden component** is any component **not visible on page load** that
>
> becomes visible **on the same URL** after an action. If the action changes the URL (for example opening an interview goes to a new page), that's a **new page**, not a hidden component.

On the **Interviews** page she lists the hidden components to scan:

- the **Show** dropdown (My interviews / All interviews)

- the **Created in** dropdown (Last 7 days … Custom range)

- the **filter icon** panel

- the **three-dots (**⋮**) menu** on each row

- **Calendar Integrations**

- the **Delete interview modal**

![Interview filter expanded in the application](assets/session-10/s10-p26-img01.png)

> **AI image explanation (PDF page 26):** The Show dropdown exposes My Interviews and All Interviews above the interview table. The example supplies a component state for checking its role, name, selection, and keyboard behaviour.

The open "Show" dropdown is a hidden component: it only exists after a click, the URL doesn't

change, and a full-page scan run before opening it would miss it.

![Delete Interview modal over a dimmed page](assets/session-10/s10-p27-img01.png)

> **AI image explanation (PDF page 27):** A confirmation dialog presents explanatory text, Cancel, and Delete controls. It provides a modal example for checking accessible names, focus movement, and keyboard operation.

The Delete Interview modal is another hidden component. Open it, then run an axe partial scan

on just the dialog.

![Interview menu remaining expanded](assets/session-10/s10-p28-img01.png)

> **AI image explanation (PDF page 28):** The Show menu is still open with its two choices visible, providing another view of the component during testing. A dark block already present in the source obscures part of the filter area.

Each of these states is a separate hidden component to list in your report and scan with a partial

scan.

All of these go into the **partial scan** list for that page. How to do partial scans is in **Session 08**. How to stop dropdowns closing while you scan is in **Session 11** and **Session 12**.

### 3.13 Target size: which elements count \[45:06\]–\[45:40\]

Manasa asks whether **2.5.8 Target Size (Minimum)** applies only to buttons and dropdowns or also to text. Sathwika: **anything interactive**: buttons, dropdowns, text links such as "API", Continue/Back, even a small ✕ **close icon** must be at least **24 × 24 CSS px**. Non-interactive text such as a static search label is excluded.

> 💡 ⚠ **Note – 2.5.8 has exceptions you must know before logging bugs.** A
>
> small target **passes** if (a) a 24 px diameter circle centred on it doesn't overlap another target's circle (**spacing exception**); (b) an equivalent control of sufficient size exists on the same page; (c) it is an **inline link**

> **inside a sentence** (inline exception, so "API" in running text is usually exempt); (d) its size is set by the **browser (user agent)**, such as a default checkbox; or (e) the small size is **essential**. So a 16 px ✕ icon with plenty of empty space around it passes on spacing. Measure with DevTools (hover shows `width × height` ) or the axe "target-size" rule. (Understanding 2.5.8)

## 4. Tools shown in this session

> 💡 🔧 Full install and usage instructions are in 🧰 80 · Tools: Install & Usage
>
> Guide. Below are only the short steps as used here. 🎥 = shown in the video; 📘 = general guidance.

| Tool | Where in the video | Short how-to |
| --- | --- | --- |
| **Google Sheets –**<br>**"Accessibility**<br>**Report for a Sample**<br>**Page"** (internal) | Whole session, tabs "79<br>checklist (2.1 AA) + 2.2 AA,<br>section 508, EN", "Section<br>508 & EN standards", "Test<br>coverage on URL Page",<br>"Exported Results (Sample)" | 🎥 Make a copy of the sample report<br>for your page → in the 79-checklist<br>tab, set each row's status dropdown<br>(Manual Test – To do / Axe scanned<br>and violations reported / done / N/A)<br>→ read the 508 & EN tab for what<br>each row means. |
| **Chrome DevTools –**<br>**Elements panel** | `[20:18]` inspecting the<br>Create Question `<button>` ;<br>`[30:09]` Highcharts<br>markup on Insights | 🎥 Right-click → **Inspect** (Mac<br>`Cmd+Option+I` , Win `Ctrl+Shift+I` ) →<br>hover the element. 📘 Use the<br>**Accessibility** pane (Elements →<br>Accessibility tab) to read computed<br>Name/Role/States. |
| **axe DevTools**<br>**(Deque) extension** | Referenced for the "axe<br>scanned" statuses, hidden-<br>component partial scans<br>`[38:33]` | 📘 Install from the Chrome Web Store<br>("axe DevTools – Web Accessibility<br>Testing") → DevTools → **axe**<br>**DevTools** tab → *Scan all of my page*<br>or *Partial scan* (Select component) →<br>export results. See **Session 08**. |
| **axe Auditor**<br>**(Deque, web app)** | `[07:03]` mentioned as the<br>source of checkpoint<br>articles | 🎥 Log in with team credentials →<br>open a checkpoint (e.g. 4.1.1.b Nested<br>According to Specification) → read<br>Overview / Testing Methodology. |
| **VoiceOver** (macOS) | `[12:17]` primary screen<br>reader for thorough testing | 📘 `Cmd + F5` toggles it → `VO` =<br>`Control + Option` → `VO + →` next<br>item, `VO + A` read all, `VO + U` rotor. |
| **NVDA** (Windows,<br>free) | `[12:17]` smoke test only | 📘 Download from [nvaccess.org](<http://nvaccess.org/>) →<br>install → `Insert + ↓` say all, `H` next<br>heading, `Tab` next control, `Insert +`<br>`F7` elements list. |
| **JAWS** (Windows,<br>paid) | `[17:29]` mentioned, **not**<br>**tested** | 📘 Freedom Scientific; 40-minute<br>demo mode. |
| **LambdaTest** | `[16:21]` how the team runs<br>NVDA from a Mac | 🎥 (described) Open a Windows VM<br>with a browser in LambdaTest → start<br>NVDA in the VM → do a quick pass<br>for blockers. 📘 Audio from remote<br>VMs can lag; if NVDA doesn't speak,<br>ask a teammate with a Windows<br>machine. [lambdatest.com](<https://www.lambdatest.com/>) |
| **Adobe Acrobat /**<br>**Reader** | `[35:43]` needed for PDF<br>and "preservation" tests<br>(postponed) | 📘 Acrobat Pro: *All tools → Prepare*<br>*for accessibility → Check for*<br>*accessibility*; Reader can only read<br>tags. |
| **VPAT 2.5 template**<br>**(ITI)** | `[32:39]` for the ACR | 📘 Download from [itic.org VPAT page](<https://www.itic.org/policy/accessibility/vpat>)<br>→ choose **INT** edition for WCAG +<br>508 + EN in one report. |
| **Highcharts** (in HRW<br>Insights) | `[29:31]` example of an<br>embedded component | 📘 Check whether its accessibility<br>module is enabled: tab into the chart;<br>you should be able to arrow through<br>data points and hear values. |
| **Voice Control**<br>(macOS) | 📘 not shown; answers the<br>speech-input question | System Settings → Accessibility →<br>Voice Control → On → say "Click<br>*visible label*". |

## 5. How to test it yourself – step-by-step checklist

**A. Before you start a page**

Copy the sample report; confirm the 508 and EN rows exist in the checklist tab.

Finish your **WCAG 2.2 AA** checkpoints first (keyboard pass, screen-reader pass, axe full + partial scans).

List the page's **hidden components** (dropdowns, filters, ⋮ menus, modals, side panels that open on the same URL) and scan each with an axe partial scan.

**B. Section 508 rows**

**Web content (WCAG 2.0 AA):** mark *done* once step 2 is complete.

**Multimedia:** any `<video>` , `<audio>` , YouTube/Vimeo/Wistia embed? If none → *N/A*. If yes:

captions present, **accurate**, **in sync** (spot-check 3 points: start, middle, end)

audio-only → transcript linked nearby; visual-only → audio description or text alternative

Tab reaches Play, Mute, Volume, CC, Full screen; Enter/Space operate them; each has a name ("Play", not "button")

CC/AD controls are at the same level as volume (not buried in a settings sub-menu)

**AT compatibility:** confirm your VoiceOver pass covered every interactive element; do a 10-minute **NVDA smoke test** (can you reach and operate every control? any silent controls or traps?). Optional: a 5-minute **Voice Control** pass.

**Support docs & help:** on your page, find FAQ accordions, "Contact us"/"Request demo" forms, chat widgets and help links. Test them like any WCAG component. Follow your project's scope decision for external help-centre pages.

**Embedded software:** list custom widgets (charts, sliders, date pickers, rich editors, code editors). Check name/role/state in the Accessibility pane and with VoiceOver.

**VPAT/ACR:** mark *N/A* at page level.

**C. EN 301 549 rows**

Mark the clauses that are covered by WCAG/508 as covered; follow the scope decision for documents/preservation.

**D. Close out**

Update each row's status dropdown; add evidence (screenshot/recording) for every failure; log bugs with SC and standard references.

## 6. Common bugs & how to log them

| Issue | WCAG SC /<br>standard | Severity | Sample bug title |
| --- | --- | --- | --- |
| Product video has no<br>captions | 1.2.2 (A); 508<br>E205.4 / 503.4;<br>EN 9.1.2.2 | Critical (for Deaf<br>users) | `[Home] Explainer video`<br>`has no captions` |
| Captions out of sync by<br>&gt; 2 s or inaccurate | 1.2.2 (A) | Major | `[Onboarding video]`<br>`Captions lag speech by`<br>`~4 s and mis-spell`<br>`product names` |
| Video player CC / Play<br>button not reachable by<br>keyboard | 2.1.1 (A); 508<br>503.4 | Critical | `[Pricing] Video player`<br>`controls not keyboard`<br>`operable` |
| Custom slider/toggle<br>silent in screen reader<br>("blank") | 4.1.2 (A); 508<br>502.3; EN 11.5 | Critical | `[Settings] Volume`<br>`slider has no accessible`<br>`name, role or value` |
| FAQ accordion doesn't<br>announce<br>expanded/collapsed | 4.1.2 (A); 508<br>602/603 scope | Major | `[Pricing FAQ] Accordion`<br>`questions don't expose`<br>`aria-expanded` |
| Contact form fields<br>have only placeholders | 3.3.2 (A), 1.3.1 (A) | Major | `[Request Demo] Form`<br>`fields lack persistent`<br>`visible labels` |
| Chat widget: new<br>messages not<br>announced | 4.1.3 (AA); EN<br>12.2 | Major | `[Support chat] Incoming`<br>`messages not announced`<br>`to screen readers` |
| Highcharts chart data<br>not available to AT | 1.1.1 (A), 1.3.1 (A) | Major | `[Insights > Test Usage]`<br>`"Average Test Rating`<br>`Trend" chart has no text`<br>`alternative or data`<br>`table` |
| Close (✕) icon 14 × 14<br>px with adjacent<br>targets overlapping | 2.5.8 (AA) | Minor | `[Interview modal] Close`<br>`icon below 24×24 px and`<br>`too close to adjacent`<br>`button` |
| Visible label not in<br>accessible name<br>(breaks speech input) | 2.5.3 (A) | Major | `[Interviews] "Created`<br>`in" dropdown's`<br>`accessible name is`<br>`"Select date range`<br>`filter"; voice command`<br>`"Click Created in"`<br>`fails` |

**Bug report template (508/EN-aware):**

```
Title: [Page > Component] Short description of the failure
Standard(s): WCAG 2.2 SC 1.2.2 Captions (Prerecorded) – Level
A | Section 508 E205.4 | EN 301 549 9.1.2.2
URL / Steps: 1. Go to … 2. Play the video … 3. Turn on CC …
Actual: No caption track; CC button absent.
Expected: Accurate, synchronised captions; CC toggle reachabl
e with Tab and announced as "Captions, toggle button".
AT/Browser: VoiceOver + Safari 18 / NVDA 2024.4 + Chrome (Lam
bdaTest)
Evidence: screen recording, axe export (if any)
Impact: Deaf and hard-of-hearing users cannot access spoken c
ontent.
```

## 7. Interview / revision questions

1. **How is WCAG different from Section 508 and EN 301 549?** WCAG is a technical guideline (testable success criteria). Section 508 (US) and EN 301

549 (EU) are legal or procurement standards that adopt WCAG (2.0 AA and 2.1 AA respectively) and add requirements for software, documents, AT interoperability and support services.

2. **If a site meets WCAG 2.2 AA, does it meet Section 508's web requirement?** Yes. 508 requires WCAG 2.0 A/AA, which is a subset of 2.2 AA (4.1.1 Parsing is still reported, normally as Supports).

3. **What does 508 add for multimedia?** Practical expectations of accurate, synchronised captions and keyboard-operable players, plus (503.4) caption/audio-description controls at the same level as volume controls.

4. **What is an "accessibility API"?** The OS-level interface through which the browser exposes each element's name, role, state and value (the accessibility tree) to assistive technologies. It is not a web-service API.

5. **What is a VPAT vs an ACR?** A VPAT is the blank template from ITI; an ACR is the completed report stating Supports / Partially Supports / Does Not Support / Not Applicable for each criterion.

6. **Why is testing with one screen reader usually enough to find code defects,** **but not always enough?** Most defects are in markup and fixes apply to all readers. But browser and screen-reader pairs differ in support for live regions, descriptions and tables, so a second reader smoke test catches pair-specific issues.

7. **What is a "hidden component" for axe scanning?** UI not visible on load that appears on the same URL after interaction (dropdowns, filters, menus, modals). Scan it separately with a partial scan while it is open.

8. **Does 2.5.8 Target Size (Minimum) apply to inline text links?** No. Inline links in a sentence are exempt, as are targets with enough spacing, user-agent- controlled targets and essential cases.

9. **Which EN 301 549 clause covers web content, and which WCAG version** **does it reference?** Clause 9; WCAG 2.1 A + AA.

10. **What is the European Accessibility Act and why does it matter to a SaaS**

**vendor?** An EU directive, applicable since 28 June 2025, that requires many private-sector products and services (e-commerce, banking, e-books, transport, etc.) to be accessible, with EN 301 549 as the harmonised

technical standard. B2B SaaS customers increasingly ask for EN 301 549 ACRs.

## 8. 🧪 Hands-on task – "Write a mini 508 + EN 301 549 ACR"

**Objective:** practise going from WCAG findings to a Section 508 / EN 301 549 conformance report, and practise the extra 508 checks (captions, AT compatibility, support channels, hidden components).

**Sites to test (all verified working):**

- **Media:** [https://www.ted.com/talks](<https://www.ted.com/talks>) (pick any talk) and [https://www.youtube.com/](<https://www.youtube.com/>) (any video with captions)

- **Support channel / contact form:** [https://www.gov.uk/contact](<https://www.gov.uk/contact>) and the FAQ accordion pattern at [https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-](<https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-faq/>) [faq/](<https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-faq/>)

- **Hidden components & custom widgets:** [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>) (deliberately inaccessible) and the modal at [https://www.w3.org/WAI/ARIA/apg/patterns/dialog-](<https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/>) [modal/examples/dialog/](<https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/>)

**Tools:** axe DevTools (Chrome), VoiceOver (Mac) or NVDA (Windows), Chrome DevTools Accessibility pane, optionally macOS Voice Control. Install notes are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>).

**Steps:**

1. **Multimedia (20 min).** On a TED talk: turn on captions and check sync at 0:30, the midpoint and the end (note any lag in seconds). Tab through the player: can you reach Play, Volume, CC/Language and Full screen? Are they announced with names? Is the CC control at the same level as volume? Note whether a transcript exists. Repeat quickly on YouTube.

2. **Support channel (20 min).** On [gov.uk/contact](<http://gov.uk/contact>): navigate only by keyboard and screen reader. Do headings and links make sense out of context? Then on the

APG FAQ: confirm each question announces "button, collapsed/expanded" and toggles with Enter and Space.

3. **Hidden components (25 min).** On the Mars demo: list every component that appears on the same URL after a click (menus, date pickers, modals, tabs). Run a full-page axe scan, then open each hidden component and run a **partial** **scan**. Note what the full scan missed.

4. **Embedded/custom widgets (15 min).** On the Mars demo, pick 3 custom controls. In DevTools' Accessibility pane record their **Name / Role / State**, then listen with your screen reader. Do they match?

5. **AT smoke test (10 min).** With a second screen reader (or Voice Control), confirm you can reach and operate the main controls you tested. Note any blocker.

6. **Write the mini ACR (20 min).** Make a table with 8 rows: 1.2.2, 1.2.5, 2.1.1, 2.5.3, 2.5.8, 4.1.2, 4.1.3, and "508 503.4 / EN 7.3 caption controls". For each site write the *Conformance Level* (Supports / Partially Supports / Does Not Support / N/A) and *Remarks*. Add 3 bug reports in the template from section 6.

**What to look for / hints:** TED and YouTube usually *support* captions, but check where the CC control sits and how it is announced. Expect the Mars demo to fail 4.1.2 (unlabelled custom controls), 1.1.1 and keyboard traps or unreachable widgets, and expect the full scan to miss issues inside closed menus and modals. The APG examples should mostly *pass* and are your "known good" reference.

**Deliverable:** one Google Sheet or Markdown file with (a) the hidden-component list for the Mars demo with full vs partial scan counts, (b) the 8-row mini ACR for 3 sites, (c) 3 bug reports.

**Time estimate:** about 2 hours.

✅ **You are done when…** every ACR row has a conformance level *and* a one-line remark backed by evidence; you can explain in one sentence why "Supports" for WCAG 2.2 AA implies Section 508 E205.4; and your partial scans found at least one issue the full scan did not.

## 9. Key takeaways

- **WCAG is the technical yardstick. Section 508 (US) and EN 301 549 (EU) are** **legal standards that point to it**: 508 to WCAG 2.0 AA, EN to WCAG 2.1 AA. Testing WCAG 2.2 AA covers both web baselines.

- For a web SaaS product, the real additions are **accurate, synchronised** **captions with operable media controls**, **real AT usability checks** (not just correct markup), **accessible help/FAQ/contact/chat channels**, **custom/embedded widgets exposing name/role/state**, and a final **VPAT/ACR**.

- The team tests **VoiceOver thoroughly and NVDA as a smoke test** (via LambdaTest). Most bugs reproduce on any reader, but some browser and screen-reader pairs differ.

- The spreadsheet's item numbers are shorthand. In a formal ACR, cite the official 508 sections (E205.4, 502, 503.4, 602/603) and EN 301 549 clauses (9, 10, 11.5, 11.8.3, 12).

- A **hidden component** is UI that appears on the same URL after an action. Each one needs its own axe **partial scan**.

- **Target Size 2.5.8** applies to all interactive targets, but check the spacing, inline-link, equivalent-control and user-agent exceptions before logging.

- Open items from this session (PDFs, preservation of accessibility, help-centre scope, speech input) were settled in **Session 11**. Speech input is worth testing anyway through 2.5.3 Label in Name.

## Links preserved from PDF

- <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>
