<!-- Converted from: Session 05 – Screen Reader Testing with VoiceOver  409a50e0dca381aa9cf5e4a38a50ed68.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 05 – Screen Reader Testing with VoiceOver (Read mode, Focus mode & LNRSVD)

> 💡 🎯 **What you will learn:**
>
> - What a **screen reader** is, which ones matter (NVDA, JAWS, VoiceOver), and which one the team uses for what
>
> - How to turn on **VoiceOver** on a Mac and **NVDA on LambdaTest** (cloud Windows) when you don't have a Windows PC
>
> - The difference between **read mode** (reading everything) and **focus mode** (tabbing through interactive elements)
>
> - The team's **LNRSVD rule**: every interactive element must announce its **Label, Name, Role, State, Value**, and all of it must be **Descriptive**. Plus a 7th rule: *never miss information*.
>
> - How to verify fixes when developers send a **QA request** for accessibility bugs, and how to estimate the effort
>
> 🎥 Source: `A11ySession5.mp4` · Duration 41:50 · Presenter: Sathwika (questions from Chandan)

**Before you start:** the concepts *accessible name*, *role* and *accessibility tree* are explained in **00 Start Here §4–5**. Full install steps for NVDA, VoiceOver and JAWS are in **80 Tools - Install & Usage Guide §2**. Keep the VoiceOver and NVDA shortcut tables from **90 Cheat Sheets §2** open while you practise.

## 1. Session summary

Customers think of two things first when they hear "accessibility": **keyboard navigation** and **screen reader checks**. Having covered the keyboard, Sathwika brings screen reader testing forward because it helps you understand many of the remaining WCAG checkpoints. She introduces the three main screen readers (JAWS, NVDA, VoiceOver). The team uses **VoiceOver** day to day; for external audits (Deque tested with NVDA) both NVDA and VoiceOver must work. She shows where NVDA lives in **LambdaTest**, then turns on VoiceOver and explains **read mode** (VO reads every piece of text, interactive or not, and you move with the arrow keys) and **focus mode** (Tab/Shift+Tab through interactive controls only). The core of the session is the **six announcements every interactive element needs: Label, Name, Role, State, Value, and** **all Descriptive**. She demonstrates them on the HackerRank Interviews page: the "Created in" date filter, the "Interview Title" text field in a dialog, and the Status filter icon button ( `aria-label="Select interview status filter"` , role menu pop-up, collapsed/expanded, "Ready and Finished selected, 2 items"). She adds a seventh rule, that **no information may be** **missed**, including small visual cues like a green "filter applied" dot or a notification count badge. She also notes that VoiceOver's spoken key hints ("press Control-Option-Space") are not requirements: standard keys (Enter/Space) must work. She closes with process: most checkpoints are manual, and verifying a developer's QA request of 10–15 customer- reported issues takes about 1–2 hours for accessibility plus functional regression, then the status moves "Ready for QA → Accessibility +1 → QA sign-off".

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Screen reader (SR)** | Software that turns what is on screen into speech or braille, and lets the user<br>navigate with the keyboard (or gestures on mobile). Used mainly by blind and<br>low-vision people. | VoiceOver says "Export<br>interviews, button" |
| **VoiceOver (VO)** | Apple's built-in screen reader on macOS and iOS. | System Settings → Accessibility<br>→ VoiceOver |
| **NVDA** | *NonVisual Desktop Access*, a free, open-source Windows screen reader and<br>the most used in testing. | Deque audited HackerRank with<br>NVDA |
| **JAWS** | *Job Access With Speech*, a paid Windows screen reader (Freedom<br>Scientific), common in enterprises and government. | Customer reports "NVDA, JAWS:<br>state not informed" |
| **VO keys** | The VoiceOver modifier: `Control + Option` (or Caps Lock if set). Written<br>"VO". | `VO + A` = read all |
| **LambdaTest** | A cloud service that gives you real Windows/Mac browsers in your browser<br>tab. It has a built-in screen reader (NVDA) toggle. | Used because team members<br>are on Macs |
| **Read mode**<br>(browse/virtual mode) | The SR reads *all* content (headings, paragraphs, list items, controls) and you<br>move line by line or element by element. | Reading a coding question's<br>description |
| **Focus mode** | You move only between **interactive** elements with Tab / Shift+Tab, and the<br>SR announces each control. | Tabbing through filters and<br>buttons |
| **Interactive vs non-**<br>**interactive content** | Interactive = you can operate it (links, buttons, inputs, dropdowns). Non-<br>interactive = static text, images, headings. | "Created in" label = non-<br>interactive; the dropdown =<br>interactive |
| **Label** | The *visible* text naming a control. | "Created in", "Interview Title" |
| **Name / accessible**<br>**name** | What the SR announces as the control's name. It may come from the visible<br>label, `aria-label` , `aria-labelledby` , `alt` , etc. Deque treats "name" and<br>"accessible name" as the same thing. | `aria-label="Select interview`<br>`status filter"` |
| **Role** | What *kind* of control it is. It tells the user how to operate it. | button, link, combobox, menu<br>pop-up, checkbox, tab, edit text |
| **State** | The control's current condition. | collapsed / expanded, checked /<br>unchecked, selected, disabled |
| **Value** | The current content or selection. | "Last 6 months", "My<br>Interviews", "Ready, Finished" |
| **Placeholder** | Grey hint text inside an empty input. It disappears when you type, so it is **not**<br>a label. | "Add title here" |
| **Caption panel** | VoiceOver's on-screen text box that shows everything it speaks. Handy for<br>testing with the sound off. | "You are currently on a selected<br>tab, 1 of 2" |
| **QA request** | A developer asking QA to verify that a batch of accessibility fixes is done. | "First 10 issues are fixed" |
| **Accessibility +1** | Team status meaning "the accessibility fix is verified". | Dev Status column in the master<br>sheet |
| **QA sign-off** | Final status after both accessibility and functional regression pass. | Last step of the workflow |

## 3. In-depth notes

### 3.1 Why screen reader testing matters \[00:00\]

- Customers' first two questions are always: *Can I use it with a keyboard? Can I use it with a screen reader?*

- **Goal:** a blind user must get **all the context a sighted user gets** `[02:03]` . Anything visible must be available to the screen reader, even a small "1" notification badge on the HackerRank help (Pendo) icon.

- Screen reader testing is also how you understand later checkpoints such as **1.3.1 Info and Relationships**, **4.1.2 Name,** **Role, Value** and **4.1.3 Status Messages**.

### 3.2 Which screen readers? \[00:30\]

| Screen reader | Platform | Cost | Team usage |
| --- | --- | --- | --- |
| **VoiceOver** | macOS / iOS (built in) | Free | Day-to-day testing across all HackerRank products |
| **NVDA** | Windows | Free | Deque audit; required when committing to customers; via **LambdaTest** |
| **JAWS** | Windows | Paid | Customers sometimes test with it (issues tagged "NVDA, JAWS") |

> 💡 ⚠ **Note:** different screen readers interpret the same code slightly differently, and browser pairing matters. The
>
> common test pairs are **NVDA + Chrome/Firefox**, **JAWS + Chrome/Edge**, **VoiceOver + Safari** on Mac/iOS, and **TalkBack + Chrome** on Android. The team uses VoiceOver with Chrome. That works, but Apple optimises VoiceOver for Safari, so if something sounds odd, re-check in Safari before logging the bug.

### 3.3 Turning screen readers on

**VoiceOver on macOS** `[01:00]` **:** System Settings → **Accessibility** → **VoiceOver** toggle (or the shortcut `Cmd + F5` , or triple- press Touch ID).

![VoiceOver settings in macOS](assets/session-05/s05-p03-img01.png)

> **AI image explanation (PDF page 3):** System Settings is open to Accessibility → VoiceOver, showing the VoiceOver toggle and buttons for training and the utility. The screenshot identifies where the screen reader can be enabled and configured.

System Settings → Accessibility → VoiceOver. "Open VoiceOver Training…" is a good 20-minute tutorial for beginners.

**NVDA on LambdaTest** `[03:02]` **:** open a Real-Time browser session (e.g. Windows 11 + Chrome), paste the URL, then click the **accessibility icon** in the left toolbar → **Screen Reader** toggle. NVDA starts reading ("Login, technical recruiting talent…").

![Remote Windows browser with screen reader enabled](assets/session-05/s05-p04-img01.png)

> **AI image explanation (PDF page 4):** A LambdaTest browser session shows Chrome on Windows and an accessibility popup with its screen-reader switch enabled. A notification confirms that the screen reader has been enabled for the session.

LambdaTest's Accessibility panel → Screen Reader toggle starts NVDA inside the cloud Windows machine. Make sure "audio is enabled on your

system".

> 💡 ⚠ **Note:** as Session 04 mentioned, some NVDA features (e.g. the Elements List `Insert+F7` ) do not work reliably
>
> through LambdaTest because the Insert key may not pass through. For serious NVDA testing, use a real Windows PC or VM with NVDA installed from [https://www.nvaccess.org/download/](<https://www.nvaccess.org/download/>).

### 3.4 Read mode vs focus mode \[04:06\]

Sathwika describes two ways of using a screen reader. These are mental models; you do not pick them from a menu `[10:04]` .

|  | **Read mode** | **Focus mode** |
| --- | --- | --- |
| What gets announced | **Everything**: interactive *and* non-interactive (text,<br>headings, list items) | **Only interactive** elements (links, buttons, fields,<br>dropdowns) |
| Keys used (VoiceOver, as<br>in video) | Start "read all", then **Right / Left arrow** to move | **Tab / Shift+Tab**, Enter, Space, Esc, arrows inside widgets |
| Purpose | Can the blind user *read* all the content? | Can the blind user *operate* every control, and does each<br>control announce LNRSV? |
| Leave it | Press Tab (you switch to focus mode), or turn VO<br>off | n/a |

**Read mode demo** `[07:00]–[09:05]` **.** On a CodePair interview question ("Do They Belong?"), VO read the whole description ("Determine if a triangle formed by three points…"), then the scenarios list ("List, 5 items… 1 of 5: 0: the lines do not form a valid non-degenerate triangle…"), even though the text is not interactive.

![VoiceOver reading question-description text](assets/session-05/s05-p05-img01.png)

> **AI image explanation (PDF page 5):** A VoiceOver caption panel repeats part of the coding problem’s description while a focus rectangle marks the text region. It demonstrates reading static content in an interview workspace.

Read mode: VoiceOver reads static problem text. The caption panel (bottom right) shows exactly what is spoken.

![VoiceOver announcing the Description tab](assets/session-05/s05-p05-img02.png)

> **AI image explanation (PDF page 5):** The caption panel says “Description, selected, tab, 1 of 2” while the Description control is outlined. The announcement communicates the control’s name, selected state, role, and position within a tab set.

Each arrow press moves to the next chunk of text. A sentence split into several chunks is not a bug, as long as all of it can be reached.

- **Not a violation** `[09:05]` **:** VO might read a sentence in two or three pieces (one arrow press each). As long as every word can be reached, this is fine; it depends on how the DOM is structured.

- Chandan's question `[10:04]` : how do you pause? Stop pressing keys and VO stops once it finishes the current item. `Control` alone silences speech immediately.

- On a **new page**, do a full read-through. On a **regression** (a small change), you can focus on the changed parts only `[13:02]` .

> 💡 ⚠ **Note on keys:** in the video, read mode was started with "Command + A" and arrows were used alone. In
>
> default VoiceOver the commands are:
>
> - **Read all from cursor:** `VO + A` ( `Control + Option + A` )
>
> - **Next / previous item:** `VO + Right / Left arrow` . Plain arrows only work when **Quick Nav** is on (toggle with `Left +` `Right arrow` together).
>
> - **Stop speaking:** `Control`
>
> - **Rotor** (lists of headings, links, form controls, landmarks): `VO + U`
>
> In NVDA, "read mode" is called **browse mode** and "focus mode" is literally **focus mode**. NVDA switches automatically when you enter a form field, and you toggle manually with `NVDA + Space` . Read all = `NVDA + Down arrow` ; next line = `Down arrow` ; next heading = `H` . See the ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

**Tip** `[14:01]` **: test with the caption panel.** If the speech gets in the way, for instance when you are presenting or on a call, lower the volume and read VO's **caption panel**. It shows the same text.

### 3.5 Focus mode: what each interactive element must announce \[13:30\]

**Demo of focus mode on Interviews** `[15:00]` **:** tabbing from the top: "Interview List, selected, tab, 1 of 2, interview pages, tab group" → "Select interview type filter description, option My interviews, selected… press Down to open the menu, clickable, menu pop-up, combo box" → "Search by title or candidate email, menu pop-up, search text field" → "Select date range filter… Last 6 months" → "Select interview status filter, menu pop-up, collapsed, button" → "Export interviews, button, group".

![VoiceOver announcing the Interview List tab](assets/session-05/s05-p07-img01.png)

> **AI image explanation (PDF page 7):** The focused Interview List control is announced as a selected tab, first of two, within an interview-pages tab group. It supplies a concrete example of useful role, state, and grouping information.

A good announcement for a tab: name ("Interview List"), state ("selected"), role ("tab"), position ("1 of 2") and the group's name ("interview

pages").

![VoiceOver announcing the interview-type filter](assets/session-05/s05-p07-img02.png)

> **AI image explanation (PDF page 7):** The Show dropdown is focused, and the caption describes the interview-type filter, selected My Interviews option, and an instruction to press Down to open the menu. The example shows how name, value, role, and operation can be communicated.

Focus mode: each Tab press lands on the next control and VoiceOver announces its name, value, role and state.

**VoiceOver's key hints are not requirements** `[16:04]` **.** VO often says "To click this button, press Control-Option-Space". That is VO's own command. NVDA and JAWS have different ones, and developers can't make every SR-specific shortcut work. What matters is that **standard keys** work (Enter/Space on buttons, arrows in menus) and that the **announced** **information** is complete. Don't log "Control-Option-Space doesn't open Export" as a bug; check that Enter does.

![Export button with a generic VoiceOver announcement](assets/session-05/s05-p08-img01.png)

> **AI image explanation (PDF page 8):** An Export tooltip is visible over the icon button, but the caption panel only identifies a button/group and gives the activation command. The visual label and spoken output can therefore be compared for missing descriptive information.

VoiceOver's spoken hint. Ignore the key it suggests; verify the button works with Enter/Space and that its name ("Export interviews") is clear.

**The LNRSVD rule (plus "never miss anything")** `[18:05]–[25:00]`

![Screen-reader announcement checklist in a spreadsheet](assets/session-05/s05-p09-img01.png)

> **AI image explanation (PDF page 9):** The notes list six checks for each interactive element: label, name, role, state, value, and whether these are descriptive enough. This is the working checklist used in the demonstration.

The rule Sathwika added to the team checklist. Memorise it as L-N-R-S-V-D.

| # | Item | What it means | How to check | Example from the video |
| --- | --- | --- | --- | --- |
| 1 | **Label** | The visible text label of the control<br>must be announced **exactly**: "Created<br>in", not "Created". Icon-only controls<br>have no visible label, so this is N/A and<br>the name must do the job. | Compare the screen text<br>with the SR output word<br>for word | "Interview Title" field<br>announces "Interview Title"<br>`[27:06]` |
| 2 | **Name**<br>(accessible<br>name) | Extra programmatic text, often from<br>`aria-label` , that gives blind users<br>more context than the UI shows | Inspect: `aria-label` ,<br>`aria-labelledby` , `<label`<br>`for>` ; DevTools<br>Accessibility pane →<br>Name | Status filter icon: `aria-`<br>`label="Select interview`<br>`status filter" [20:02]` |
| 3 | **Role** | The control type. It must match what<br>the control *does*. There are dozens of<br>ARIA roles (button, link, combobox,<br>menu, menuitem, checkbox, radio, tab,<br>grid, row…). | SR says "button", "edit<br>text", "menu pop-up"…<br>Inspect `role=` | Filter = "menu pop-up<br>button"; title = "edit text"<br>`[28:04]` , `[29:05]` |
| 4 | **State** | The current condition, announced and<br>kept up to date | Toggle the control and<br>listen for the change | Filter "collapsed" →<br>"expanded"; checkbox<br>"ticked/unticked"; radio<br>"selected" `[22:00]` , `[30:06]` |
| 5 | **Value** | The current value or selection (not the<br>list of all options) | Change the value and<br>listen again | Date filter "Last 6 months",<br>Show "My interviews", status<br>"Ready, Finished, 2 items"<br>`[23:03]` , `[31:01]` |
| 6 | **Descriptive** | All of the above must be unambiguous<br>in context | Ask: would I understand<br>this with my eyes closed? | "Last 6" alone would be<br>unclear (days? months?)<br>`[24:03]` |
| 7 | **Never miss**<br>**information** | Every visual cue must be available:<br>badges, coloured dots, toasts, loading<br>messages, errors | Compare the screen with<br>the SR output; look for<br>anything conveyed only<br>visually | Green "filter applied" dot,<br>Pendo "1" badge, toasts,<br>"Loading…" `[24:03]` |

> 💡 ⚠ **Note:** Name and Label are related. If a control has a visible label, the accessible name should normally **be** (or
>
> start with) that visible text (SC **2.5.3 Label in Name**). Using `aria-label` to *replace* visible text with something different is a bug for speech-input users. An `aria-label` is best used for icon-only controls, as on the status filter.

**Showing where the name comes from** `[21:00]` **:** in DevTools the interview-type dropdown's input has `aria-label="Select` `interview type filter"` , `role="combobox"` , `aria-expanded="false"` , `aria-haspopup="true"` . That accounts for the name, role and state that VO announced.

![Inspecting the interview-type combobox markup](assets/session-05/s05-p10-img01.png)

> **AI image explanation (PDF page 10):** The Elements panel highlights the custom filter’s input and surrounding structure, including accessibility attributes. It connects the visible dropdown to the programmatic information a screen reader uses.

The code behind the announcement: `aria-label` supplies the name, `role="combobox"` the role, `aria-expanded="false"` the collapsed state.

**Text field example** `[27:06]` **:** in the "Interview Details" dialog, the Interview Title field announced: label "Interview Title", placeholder/name "Add title here", role "edit text", state N/A for a simple text field, and the value is announced once you type something.

![VoiceOver on a text field inside an interview dialog](assets/session-05/s05-p11-img01.png)

> **AI image explanation (PDF page 11):** The Interview Title input is focused within the Interview Details panel. VoiceOver identifies a text field inside a dialog and provides instructions for entering text and leaving the group.

VO also says it is "inside a dialogue". Context like this, telling the user they are in a modal, is part of "never miss information".

> 💡 ⚠ **Note:** the video says the placeholder is "not mandatory to be announced". Correct. But a placeholder must
>
> never be the **only** label (it vanishes when you type and usually fails contrast). A customer issue shown later says exactly this: "Placeholder text cannot serve as a label."

**Icon-button example: Status filter** `[28:04]–[32:12]` **.**

1. Label: none visible (icon), so N/A.

2. Name: "Select interview status filter" (matches the `aria-label` ).

3. Role: "menu pop-up … button". It makes sense. If it were "text field", that would be a violation.

4. State: "collapsed" → "expanded" after Enter.

5. Value: after ticking, "Ready interviews selected… ready filter selected"; with two ticked, "ready and finished filter selected, 2 items".

6. Descriptive: yes.

7. Green dot on the icon: the visual "something is selected" cue is conveyed by the announced value, so it passes.

![Expanded interview-status filter announcement](assets/session-05/s05-p12-img01.png)

> **AI image explanation (PDF page 12):** The status popover shows Ready Interviews and Finished Interviews checked. The VoiceOver caption describes the menu and its selected filters, illustrating announcement of selection state.

Name + value + count in one announcement. This is what a well-built filter sounds like.

![Collapsed interview-status filter announcement](assets/session-05/s05-p12-img02.png)

> **AI image explanation (PDF page 12):** With the popover closed, VoiceOver identifies “Select interview status filter” as a collapsed menu-popup button. This demonstrates the expanded/collapsed state that should change with the control.

Listen for the state changing ("unticked" → "selected") and the value summary after each choice.

Notification badge `[32:12]` : the help icon's "1" must be announced with context, e.g. "Help, 1 unread notification", not just "1".

### 3.6 Manual vs automatic checkpoints \[33:00\]

- Almost **all** checkpoints discussed so far are identified **manually**. Mainly the 1.1 Text Alternatives section (plus a few others) is caught automatically by **axe DevTools**.

- In the axe Auditor, each checkpoint's **Assistive Technology** / notes section tells you if "the automated tests in axe Auditor will create an issue" for it. If it says so, you can skip the manual check; otherwise test manually.

### 3.7 Verifying accessibility fixes: the QA request workflow \[34:05\]–\[40:04\]

New process: fixes from different scrums come to the **scrum's own QA** as a QA request.

**The issue master sheet** has columns for Issue details (tool + details) | Location/issue identifier (e.g. "Recruiter role &gt; Tests page &gt; filter") | Page name | Page reference | Validity | Severity | Review comments | Test type | Dev Status | Team.

![Accessibility issue log with detailed descriptions](assets/session-05/s05-p13-img01.png)

> **AI image explanation (PDF page 13):** The spreadsheet records issue details, location, page name, reference, and validity. Visible examples include missing persistent labels and new controls that appear after a checkbox action without being announced.

Three real customer-reported issues: (1) fields missing a persistent visible label (placeholder ≠ label), (2) the star/unstar toast lasts under 3 s, (3)

new elements appear after ticking a checkbox but the SR isn't told.

How to verify an issue:

1. Read **Issue details** and **Location**, and open that page (screenshots help; this customer didn't attach any).

2. Understand the expectation. Example: "notifications for remove star / add star last less than 3 seconds, recommend 3–5 seconds" → star a test, time the green toast.

3. Example: "disabled links are reachable with Tab and their state is not informed" → Tab to them. They must be skipped, or at least announced as "dimmed/disabled". *State* is item 4 of LNRSVD.

4. Retest the fix, then set Dev Status. Statuses flow: **Ready for QA** (dev) → **Accessibility +1** (QA verified the a11y fix) → functional regression of the same page → **QA sign-off**.

![Issue review and development-status columns](assets/session-05/s05-p14-img01.png)

> **AI image explanation (PDF page 14):** The issue tracker shows validity, severity, review comments, test type, development status, and team. It illustrates how validated findings are classified and followed through development.

The Dev Status dropdown: "Accessibility +1" once the fix is verified; "Development in progress" while it is still open.

**Effort estimate** `[39:05]` **:** a QA request is usually 10–15 issues, often on a single page. At 2–5 min per issue that is **1–2 h** for accessibility, plus **1–2 h** of functional regression around the changed code, so roughly **half a day to one day**, depending on the size of the code change.

> 💡 ⚠ **Note on the toast issue:** "3–5 seconds" is a usability recommendation. In WCAG terms, a toast that vanishes
>
> before users can read it is **2.2.1 Timing Adjustable**. Status toasts must also be announced without moving focus (**4.1.3 Status Messages**, via `role="status"` / `aria-live="polite"` ). A robust fix keeps the toast until dismissed, or until the user moves on, *and* uses a live region.

*(The last minutes* `[41:00]` *switch to an unrelated sanity-run discussion and are not covered here.)*

## 4. Tools shown in this session

### VoiceOver (macOS), shown in the video

**Install:** built in, nothing to install. **Turn on** *(video)*: System Settings → Accessibility → VoiceOver → toggle on. *(General)*: `Cmd + F5` , or hold `Cmd` and triple- press Touch ID. **Use it as shown** *(video)*: open Chrome on the page → start read-all → move with the arrows (read mode) → press Tab /

Shift+Tab (focus mode) → Enter to activate, Esc to close → watch the caption panel. **Recommended settings** *(general)*: VoiceOver Utility ( `VO + F8` ) → **Web** → set "Navigate web pages by: DOM order". Turn **Quick Nav** on/off with `←` + `→` together. Learn the **Rotor** `VO + U` . See **Tools §2.2**.

### NVDA via LambdaTest, shown in the video

*(Video)* LambdaTest → **Real Time** → Browser Testing → Desktop → choose **Windows 11 + Chrome** → paste the URL → **Start** → left toolbar **Accessibility** icon → **Screen Reader** toggle on. *(General)* LambdaTest needs an account (your company's or a free trial at [https://www.lambdatest.com/](<https://www.lambdatest.com/>)). For local NVDA: download from [https://www.nvaccess.org/download/](<https://www.nvaccess.org/download/>) → run the installer → "Install NVDA on this computer" → start with `Ctrl + Alt + N` . Key commands are in the **Cheat Sheets**.

### JAWS, mentioned only

*(General)* Paid; a 40-minute demo mode is available from [https://www.freedomscientific.com/products/software/jaws/](<https://www.freedomscientific.com/products/software/jaws/>). Windows only.

### Chrome DevTools, shown in the video

*(Video)* right-click the control → Inspect → read `aria-label` , `role` , `aria-expanded` in the Elements panel. *(General)* Elements → right sidebar → **Accessibility** pane shows the computed **Name, Role** and states. That is exactly what the SR will announce. See **Tools §9**.

### Team sheets, shown in the video

79 Accessibility Checklist (with the new LNRSVD rule rows) and the **Accessibility issues – Master sheet** for customer- reported issues and statuses.

## 5. How to test it yourself – step-by-step checklist

**Set-up**

- Mac: VoiceOver on ( `Cmd+F5` ), Chrome **and** Safari available. Windows: NVDA + Chrome/Firefox.

- Caption panel visible; volume at a level you can follow.

- Write down the *expected* announcement for each control **before** you listen.

**Read mode**

- Put focus at the top, start read-all ( `VO+A` / `NVDA+↓` ). Does every visible text get read, in a logical order?

- Move item by item with VO+→ (or ↓ in NVDA). Are images described? Are decorative ones skipped?

- Are lists announced as "list, N items"? Tables as "table, N columns, M rows"?

**Focus mode** (for every interactive element)

- **L**: the visible label is announced exactly.

- **N**: the accessible name is clear (inspect `aria-label` ; icon buttons must have one).

- **R**: the role matches the behaviour (button vs link vs combobox vs checkbox).

- **S**: the state is announced and updates (expanded/collapsed, checked, selected, disabled, required, invalid).

- **V**: the current value is announced and updates when changed.

- **D**: is everything unambiguous out of visual context?

- Is anything visual not spoken (badges, coloured dots, toasts, spinners, errors)?

- Do Enter/Space/Esc/arrows work as expected? (Ignore SR-specific key hints.)

- Dialogs: is "dialog" plus its title announced on open, and does focus return to the trigger on close?

**Verifying a fix**

- Reproduce on prod (or the old build) → verify on the fixed build → regression-test the page's functionality → update the status.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Icon-only button announced as just<br>"button" | 4.1.2 Name, Role,<br>Value (A) / 1.1.1 | Critical | `[4.1.2] Interviews: status filter icon button has`<br>`no accessible name (VO: "button")` |
| Visible label not announced /<br>announced differently | 1.3.1 (A), 2.5.3 (A) | Serious | `[2.5.3] Interviews: date dropdown announced as`<br>`"Created" but visible label is "Created in"` |
| Placeholder used as the only label | 3.3.2 (A), 1.3.1 (A) | Serious | `[3.3.2] Tests filters: search field has placeholder`<br>`only, no persistent visible label` |
| Wrong role (div acting as button,<br>link used as button) | 4.1.2 (A) | Serious | `[4.1.2] Templates: "Create template" announced as`<br>`"link" but opens a dialog` |
| Expanded/collapsed not announced | 4.1.2 (A) | Serious | `[4.1.2] Interviews: status filter does not announce`<br>`expanded/collapsed state` |
| Checkbox state not announced | 4.1.2 (A) | Serious | `[4.1.2] Tests list: row checkbox does not announce`<br>`checked state` |
| Selected value not announced | 4.1.2 (A) | Moderate | `[4.1.2] Interviews: date filter doesn't announce`<br>`selected value "Last 6 months"` |
| Disabled link reachable by Tab and<br>state not announced | 4.1.2 (A), 2.4.3 (A) | Moderate | `[4.1.2] Tests: disabled "Archive" link focusable`<br>`and not announced as dimmed` |
| Badge or green dot not conveyed | 1.1.1 (A) / 1.3.1 (A) | Moderate | `[1.3.1] Interviews: "filter applied" dot not`<br>`exposed to screen readers` |
| New elements appear without<br>announcement | 4.1.3 Status Messages<br>(AA) | Serious | `[4.1.3] Tests list: Lock/Archive actions appear`<br>`after selecting a test but SR is not informed` |
| Toast disappears in &lt; 3 s | 2.2.1 (A), 4.1.3 (AA) | Serious | `[2.2.1] Tests: star/unstar toast dismisses in under`<br>`3 s; not announced by SR` |
| Ambiguous name ("Last 6", "Edit") | 2.4.6 (AA) / 2.4.4 (A) | Moderate | `[2.4.6] Library: multiple "Edit" buttons announced`<br>`without the question name` |

**Bug body template:** *Screen reader + browser + OS* (e.g. "VoiceOver 14, Chrome 129, macOS 14") → *Steps* → *Actual* *announcement* (quote it exactly, as in the caption panel) → *Expected announcement* → SC → user impact → suggested fix (e.g. `aria-expanded` , `aria-label` , `role="status"` ).

## 7. Interview / revision questions

1. **Name three screen readers and their platforms.** NVDA (Windows, free), JAWS (Windows, paid), VoiceOver (macOS/iOS, built in). Also TalkBack (Android) and Narrator (Windows).

2. **What is the difference between read (browse) mode and focus mode?** Read mode reads all content, including static text, with arrow/VO-arrow navigation. Focus mode moves only between interactive controls with Tab, and keystrokes go to the control.

3. **What does LNRSVD stand for?** Label, Name, Role, State, Value, Descriptive. Every interactive element must convey these where applicable.

4. **What is an accessible name, and where can it come from?** The text an SR announces for an element: from `aria-` `labelledby` , `aria-label` , the associated `<label>` , `alt` , the element's text content, or `title` (roughly in that priority).

5. **VoiceOver says "press Control-Option-Space to click", but it doesn't work. Bug?** No. SR-specific hints aren't requirements. Verify that standard Enter/Space work and that the announced info is correct.

6. **Give an example of a state and a value.** State: collapsed/expanded, checked. Value: "Last 6 months" selected in a dropdown.

7. **A green dot marks an active filter. What must the screen reader convey?** That a filter value is applied, e.g. through the announced value "Ready selected, 1 item". Information conveyed only by colour or visuals must have a text equivalent

(1.1.1/1.3.1/1.4.1).

8. **Is a placeholder an acceptable label?** No. It disappears on input and often has low contrast. A persistent visible label is needed (3.3.2).

9. **Which WCAG SC covers name/role/state/value?** 4.1.2 Name, Role, Value (Level A).

10. **How long would you estimate to verify a QA request of 12 a11y fixes on one page?** About 1–2 h of a11y verification

plus 1–2 h of functional regression, so half a day to a day depending on the code changes.

## 8. 🧪 Hands-on task

**Objective:** practise read mode and focus mode, and produce an **LNRSVD table** for real components.

**Sites**

- APG Combobox example (a well-built reference): [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>)

- APG Modal Dialog example: [https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/](<https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/>)

- Deliberately broken: [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>) and [https://inaccessible-website.netlify.app/](<https://inaccessible-website.netlify.app/>)

- Real site: [https://www.flipkart.com/](<https://www.flipkart.com/>) (search box, filters, cart) or [https://www.naukri.com/](<https://www.naukri.com/>) (search form)

**Tools:** VoiceOver (Mac) or NVDA (Windows), Chrome DevTools Accessibility pane. See the **Tools guide** and the **Cheat** **Sheets**.

**Steps**

1. **Warm-up (15 min):** do VoiceOver Training (System Settings → VoiceOver → Open VoiceOver Training) or NVDA's "Basic Training" (NV Access). Learn: read all, next item, Tab, Rotor/Elements list, stop speech.

2. **Read mode (15 min):** on the Mars demo home page, run read-all from the top. Write down 3 things a sighted user sees that the SR doesn't say or says badly (e.g. images without alt, fake headings).

3. **Focus mode reference (20 min):** on the APG combobox, Tab to the input and record LNRSV before and after typing "a", and after pressing ↓. This is what "good" sounds like (role combobox, expanded/collapsed, the selected option announced).

4. **Focus mode on broken pages (30 min):** on Mars and inaccessible-website, Tab through every control. For **10 controls**, fill the table below.

5. **Real site (20 min):** on Flipkart or Naukri, test the search box, one filter checkbox, one dropdown and one icon-only button (cart, wishlist, close).

6. **Verify in code:** for every failure, inspect the element and look at DevTools → Accessibility (Name, Role). Note the cause (missing `aria-label` , `div` with click handler, no `aria-expanded` ).

**Deliverable:** an LNRSVD table

| # | Page | Control | Expected<br>announcement | Actual<br>announcement<br>(quote) | L | N | R |
| --- | --- | --- | --- | --- | --- | --- | --- |


with ≥15 rows, plus at least **5 bug reports** in the format from §6.

**Hints / expected findings:** on Mars, expect icon/image links without names, a date picker or radio group with missing roles/states, and unlabeled form fields. inaccessible-website has fields with no labels, "buttons" that are `div` s, and images with no alt. On Flipkart or Naukri, look for icon buttons with no name and filters that don't announce checked state.

**Time:** about 2 hours.

✅ **You are done when…** you can turn VoiceOver/NVDA on and off without looking up keys, explain read vs focus mode in one sentence each, and your table includes at least one failure in **each** of L, N, R, S and V, each matched to the right SC.

## 9. Key takeaways

- A blind user must get **everything** a sighted user gets. If it is visible, the screen reader must convey it.

- The team tests daily with **VoiceOver**; audits and customer commitments also need **NVDA** (via LambdaTest or a Windows machine).

- **Read mode** checks that content can be *read*; **focus mode** checks that controls can be *operated* and *understood*.

- Every interactive element: **Label, Name, Role, State, Value, Descriptive**, and **never miss information** (badges, dots, toasts, loaders).

- Icon-only controls need an accessible name ( `aria-label` ). Visible labels should match the announced name.

- SR-specific key hints ("Control-Option-Space") are not requirements; standard keyboard interaction is.

- Most WCAG checks are **manual**. Automated axe scans catch only part of the problems.

- Fix verification: reproduce → verify → functional regression → *Accessibility +1* → *QA sign-off*. Estimate about half a day to a day per 10–15 issues.
