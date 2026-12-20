<!-- Converted from: Session 13 – The LNRSVD Screen-Reader Method & the 409a50e0dca38170b3b3c326f77d5fb6.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 13 – The LNRSVD Screen-Reader Method & the New Manual Checkpoints

> 💡 🎯 **What you will learn:**
>
> - The team's **LNRSVD** shortcut for screen-reader checks (**L**abel, **N**ame, **R**ole, **S**tate, **V**alue, **D**escriptive enough) and how one pass with it answers 5–6 checkpoints at once
>
> - How to test the ten checkpoints moved from "covered by axe" to **manual**: Semantics, Data Tables, Lists, Color as Information, Images of Text, Titles on Pages, Link Purpose (In Context), Descriptive Labels, Label in Name and Visible Labels
>
> - How the axe Auditor articles for **1.3.1 Semantics**, **2.4.5 Multiple** **Ways** and **3.3.4 Error Prevention** apply to HackerRank, including the product decisions taken
>
> - Answers to the team's open queries: reflow sizes, `<h1>` announcements, skip-to-footer focus, the paused-IDE modal, and why Accessibility Insights is not used for logging
>
> - How to order your testing so **one keyboard pass + one screen-** **reader pass** covers most of the checklist
>
> 🎥 Source: `A11ySession13.mp4` · Duration 53:43 (the recording starts mid- sentence, partway into the LNRSVD explanation) · Presenter: Sathwika (queries from Vinuthana and Priyanka)

> 💡 📚 **Related pages:** basic terms (screen reader, accessible name, ARIA)
>
> are in 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>). A printable **LNRSVD** **test template** and VoiceOver/NVDA shortcuts are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>). Tool installs are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). Screen- reader basics: 🎓 Session 05 – Screen Reader Testing with VoiceOver (Read mode, Focus mode & LNRSVD). Navigable checkpoints (skip links, titles, multiple ways): 🎓 Session 04 – Enough Time, Seizures & Navigable (WCAG 2.2, 2.3, 2.4). Reflow: 🎓 Session 02 – Distinguishable (WCAG 1.4): Colour, Contrast, Resize, Reflow, Text Spacing & Hover Content.

## 1. Session summary

The team's first question about the axe scans was whether checkpoints marked *"Axe scanned and violations reported"* were really caught by axe. Sathwika's review found that axe scans some of them only partially or not at all. So **ten** **checkpoints moved to manual testing**, shown in the report as orange **"Manual** **Test – To do (new)"** rows with a short "how" note. She first teaches a single method for screen-reader checks. For every interactive component, check that the screen reader announces the **visible Label** first, then the programmatic **Name** (e.g. `aria-label` ), the **Role**, the **State** (expanded/collapsed…), the **Value** (the current selection or text), and that the whole announcement is **Descriptive** enough. This is **LNRSVD**. Many checkpoints (Name-Role-Value, Info & Relationships, Label in Name, Descriptive Labels, Link Purpose) are answered by that one pass. She then walks through the new manual items on HackerRank pages: inspect tables for `<table>` tags and lists for `<ul>/<ol>/<li>` , check that starring a test doesn't rely only on **yellow colour**, check that no **text is shown as** **an image** (logos are the exception), check that each page **title** matches its content (Scorecards wrongly says "Interviews | HackerRank"), that **links** make sense in context ("Click here" in a tooltip is OK only because the sentence explains it), and that every input has a **visible label, an icon or a placeholder**. She reads the axe Auditor *1.3.1 Semantics* article and explains three failure examples: chat bubbles, indented comment threads, and colour-only differences. Her estimate is that the new checks add only **5–10 minutes per page**, if testers do one thorough keyboard

pass and one LNRSVD screen-reader pass and then fill the checklist from those. The last 20 minutes answer the team's query sheet: reflow resolution, `h1` vs "heading level 1", missing focus on skip-to-footer (a bug), *Multiple Ways* exceptions for step pages, *Error Prevention* (payment pages), and the **paused-IDE** **modal**. For that modal: test only the modal, ignore the disabled background, and use the 79-point checklist plus axe rather than Accessibility Insights.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **LNRSVD** | Sathwika's mnemonic for what a screen<br>reader must convey for each interactive<br>component: **L**abel, **N**ame, **R**ole, **S**tate,<br>**V**alue, **D**escriptive enough. | "Created in, Select date<br>range filter, pop-up<br>button, collapsed, Last 6<br>months" |
| **Visible label** | The text you can see next to or above a<br>control. | "Show", "Search",<br>"Created in" on<br>Interviews |
| **Accessible name**<br>(programmatic<br>label) | The name the browser gives a control in<br>the accessibility tree, computed from<br>`<label>` , `aria-labelledby` , `aria-label` ,<br>inner text, `title` or `alt` (in that priority,<br>roughly). Screen readers announce this. | `aria-label="Select`<br>`date range filter"` |
| **Role** | What kind of control it is. | button, link, combobox,<br>checkbox, tab,<br>menuitem, textbox |
| **State** | The control's current condition. | expanded / collapsed,<br>checked, selected,<br>pressed, disabled,<br>required, invalid |
| **Value** | The current content or selection. | "Last 6 months", typed<br>text, slider "30%" |
| **Semantic HTML** | Using elements for their meaning<br>( `<table>` , `<ul>` , `<h1>` , `<button>` ) rather<br>than styled `<div>` s. | A data grid coded with<br>`<table>` / `<th>` |
| **Data table** | Tabular data with row/column<br>relationships; needs `<table>` , `<th>` (with<br>`scope` where needed) or ARIA grid/table<br>roles. | Users list in Settings →<br>Teams Management |
| **Color as**<br>**information** | Using colour alone to tell users something<br>(selected, error, status). Fails WCAG 1.4.1. | Starred test = yellow<br>star only |
| **Images of text** | Text rendered as a picture rather than real<br>text. Fails 1.4.5 unless it's a logo or<br>essential. | A heading made as a<br>PNG |
| **Page title** | The `<title>` shown in the browser tab,<br>announced first by screen readers. | "Interview Templates \|<br>HackerRank" |
| **Link purpose (in**<br>**context)** | A user can tell where a link goes from its<br>text plus its surrounding sentence,<br>paragraph, list item or table cell. | "…Click **here** to view the<br>help article to know<br>more." |
| **Placeholder** | Grey hint text inside an empty field that<br>disappears when you type. | "Search by title or<br>candidate email" |
| **Status message** | A message about the result of an action<br>that appears without moving focus<br>("Interview deleted"). Must be announced<br>(WCAG 4.1.3). | Toast after deleting an<br>interview |
| **Inert / disabled**<br>**background** | Content behind a modal that can't be used<br>while the modal is open. | IDE behind "Your IDE<br>has been paused" |
| **axe Auditor** | Deque's guided manual-audit web app<br>with one article per checkpoint (Overview,<br>Testing Methodology, Things to think<br>about). | `1.3.1.a Semantics` ,<br>`2.4.5.a Multiple Ways` |

## 3. In-depth notes

### 3.1 The LNRSVD method \[00:00\]–\[06:06\]

*(The recording begins after the method was introduced. The order below is* *reconstructed from what follows.)*

Sathwika uses the **Interviews** page filters (*Show*, *Search*, *Created in*) to explain what the screen reader should announce when focus lands on an interactive component:

| Step | What to check | HackerRank example (Interviews<br>page) |
| --- | --- | --- |
| **L – Label** | The **visible label** is read, **first** and **in**<br>**full**. It must not read "My interviews<br>… show" in the wrong order, or only<br>part of "Created in". If there is no<br>visible label, skip this step. | "Show", "Created in" |
| **N – Name** | Then the **programmatic label /**<br>**accessible name**, often from `aria-`<br>`label` or `aria-labelledby` , which is<br>not visible on screen. | `aria-label="Select interview`<br>`type filter"` ; for Created in<br>`aria-label="Select date range`<br>`filter"` |
| **R – Role** | The component type. | dropdown/combobox, text field,<br>menu item, button |
| **S – State** | The condition, which depends on the<br>role. | collapsed / expanded |
| **V – Value** | The pre-filled value, if any. If there is<br>no value, nothing needs to be<br>announced. | Search: empty; Show: "My<br>interviews"; Created in: "Last 6<br>months" |
| **D – Descriptive**<br>**enough** | Taken together, does the<br>announcement convey the<br>component's purpose? This is<br>subjective; judge it as a user would. | "Show, select interview type<br>filter, pop-up button, My<br>interviews" ✅ |

![Date filter’s selected value and combobox markup](assets/session-13/s13-p06-img01.png)

> **AI image explanation (PDF page 6):** The selected Last 6 months value appears in the DOM beside the filter input and live-region elements. This is a concrete example for checking name, role, state, value, and whether the announcement is descriptive.

The "N" in LNRSVD: the visible label says "Created in", but the code's accessible name is `aria-` `label="Select date range filter"` . Also note `role="combobox"` (R) and `aria-expanded="false"` (S).

![Inspecting the Created in filter and its label](assets/session-13/s13-p07-img01.png)

> **AI image explanation (PDF page 7):** Chrome highlights the date-range filter while the Elements panel shows its label, selected value, input role, and accessibility attributes. The screenshot supports comparing visible labels with the programmatic information used by assistive technologies.

Hovering nodes in Elements shows which DOM node is the visible label and which is the

combobox that carries the aria-label.

**Why use it** `[05:21]–[06:00]` : in the manual checklist, screen-reader expectations are **spread across many checkpoints** (Name-Role-Value, Info & Relationships, Label in Name, Descriptive Labels, Link Purpose…). Instead of reading each article and testing separately, do **one LNRSVD pass per component** and then fill in pass/fail for all the related checkpoints.

> 💡 ⚠ **Note – how accessible names really work (and a bug in the**
>
> **example).** Two precise points:
>
> 1. A screen reader announces **one accessible name**, computed by the [Accessible Name and Description Computation](<https://www.w3.org/TR/accname-1.2/>). `aria-labelledby` wins over `aria-label` , which wins over `<label for>` , then inner text and

> `title` . So `aria-label` **replaces** the visible `<label>` . It is not read "after" it. If you hear "Created in" *and* "Select date range filter", one of them probably comes from a separate text node or a description ( `aria-` `describedby` ).
>
> 2. That is why the example matters. If the combobox's name is *only* "Select date range filter", the visible text "Created in" is **not in the** **accessible name**, which fails **2.5.3 Label in Name (A)**. A voice- control user saying "click Created in" can't activate it. The fix is `aria-` `labelledby` pointing at the visible label, or an `aria-label` that **starts** **with** the visible text ("Created in – date range filter").
>
> Also note: announcement **order differs** between screen readers. VoiceOver often says *name, value, role, state*; NVDA says *name, role,* *state, value*. Don't log an order difference as a bug. Log missing or wrong pieces. A printable LNRSVD template is in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>) (section 4).

### 3.2 The new manual checkpoints in the report \[06:06\]

These rows now show **"Manual Test – To do (new)"** (orange) with a one-line note in column C:

![New manual-testing rows in the report](assets/session-13/s13-p09-img01.png)

> **AI image explanation (PDF page 9):** The spreadsheet marks checkpoints such as Semantics, Data Tables, Lists, Colour as Information, Titles, Link Purpose, and Labels for new manual checks. Notes describe checks that must go beyond automatically reported violations.

The ten checkpoints moved from "covered by axe" to manual. Column C holds the one-line test

hint for each.

| Checkpoint | WCAG SC (level) | Sheet note (paraphrased) |
| --- | --- | --- |
| Semantics | 1.3.1 Info and<br>Relationships (A) | A few things must be verified manually |
| Data Tables | 1.3.1 (A) | Inspect DevTools for HTML markup / LNRSVD |
| Lists | 1.3.1 (A) | Inspect DevTools for list markup / LNRSVD |
| Color as<br>Information | 1.4.1 Use of Color (A) | Conveyed visually without relying on colour<br>(symbol, text, font weight, pattern) + screen<br>reader accessible |
| Images of Text | 1.4.5 Images of Text<br>(AA) | Text not presented as image (logos excepted) |
| Titles on Pages | 2.4.2 Page Titled (A) | Title relevant to page content |
| Link Purpose (In<br>Context) | 2.4.4 (A) | Identify while using screen reader |
| Descriptive Labels | 2.4.6 Headings and<br>Labels (AA) | Visible labels should be descriptive enough |
| Label in Name | 2.5.3 Label in Name<br>(A) | Label, name, role, state, value, descriptive<br>enough |
| Visible Labels | 3.3.2 Labels or<br>Instructions (A) | No form field without a label, icon or<br>placeholder |

### 3.3 Data Tables \[06:14\]–\[08:38\]

**Expectation:** tables are coded as tables. Two ways to test; **screen-reader testing** **is optional** for this checkpoint:

1. **DevTools (preferred, faster):** Inspect → pick the table → confirm `<table>` (with `<thead>` / `<th>` ) rather than `<div>` rows and text.

2. **Screen reader:** read the table with the LNRSVD approach; any problem means a fail.

Why it's now manual: axe sometimes scans this only **partially or not at all**.

![Inspecting a user-table header control](assets/session-13/s13-p11-img01.png)

> **AI image explanation (PDF page 11):** The Users table is shown with a Select All header cell highlighted. DevTools exposes table and header-cell markup, while the tooltip identifies the inspected element’s name and role.

A properly coded data table: `<table aria-label="Users table" role="grid">` , `<thead>` , and `<th`

`role="columnheader">` . This passes the markup check.

> 💡 💡 **Senior tester checks for tables (1.3.1):** (1) header cells are `<th>` , not
>
> bold `<td>` ; (2) complex tables use `scope="col|row"` or `headers` / `id` ; (3) the table has a name ( `<caption>` , `aria-label` or `aria-labelledby` ); (4) **layout** **tables** (used only for positioning) must *not* expose table semantics ( `role="presentation"` ); (5) `role="grid"` promises **arrow-key cell navigation**, so if it's just a read-only list, `role="grid"` without arrow-key support is itself a bug. Screen-reader check: VoiceOver `Ctrl+Option+Cmd+T` (next table) and `VO + arrows` should announce "Name, column 1 of 6"; NVDA `T` jumps to a table and `Ctrl+Alt+arrows` moves between cells while announcing headers. Reference: [APG Table example](<https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/table/>).

### 3.4 Lists \[08:38\]–\[10:09\]

- Wherever items are presented as a list, **inspect** and confirm `<ul>` / `<ol>` with `<li>` children (or `role="list"` / `listitem` ).

- Screen-reader testing is again optional; inspecting is faster.

- Effort for Data Tables + Lists together: **about one minute per page**.

> 💡 💡 A screen reader announces "list, 5 items" when markup is right,
>
> which tells blind users how much content there is. Common failures: `<div>` s styled with bullets, `<li>` outside a `<ul>` , and CSS `list-style: none` in Safari, which removes list semantics in VoiceOver (fix: `role="list"` on the `<ul>` ).

### 3.5 Color as Information \[10:09\]–\[14:32\]

**Expectation:** information conveyed by colour is **also conveyed another way** (symbol, text, font weight, pattern) **and** is available to screen readers.

- Across 1.5 years of audits, the only HRW case found was **starring a test** on the **Tests** page: a starred test shows a **yellow star**, an unstarred one a grey outline star.

- The "photocopy test": print the page to PDF and photocopy it in black and white. If all information survives, it passes.

- A colour-blind user may not see the yellow. Suggested fix: give the starred state a **bold or thick outline** (or a filled shape), so the difference is visible in black and white.

- The screen reader must also **announce the difference**, e.g. "Star, toggle button, pressed" vs "not pressed".

- **How to spot candidates fast:** on each page, look for any colour other than black and white and ask "does this colour mean something?"

![Tests page and its structural markup](assets/session-13/s13-p13-img01.png)

> **AI image explanation (PDF page 13):** The Tests page appears above the Elements panel, with its main container selected. It is used to investigate how the visible list of tests is represented programmatically.

The only colour-as-information case found on HRW: a starred test is marked mainly by yellow

colour.

![Closer view of the test listing](assets/session-13/s13-p13-img02.png)

> **AI image explanation (PDF page 13):** The cropped listing shows test names, stars, metadata, and outcome counts under the Active Tests tab. It provides the visible relationships to compare with the page’s markup and screen-reader output.

Toggle it yourself. Does the starred state still stand out in greyscale, and does the screen reader

say "pressed / not pressed"?

> 💡 ⚠ **Note – fill vs outline can count as a non-colour cue.** If the starred
>
> icon is **filled** and the unstarred one is an **outline**, shape differs as well as colour, and that can pass 1.4.1. Then check that the filled shape has ≥ **3:1** **contrast** against its background (**1.4.11 Non-text Contrast**). A pale yellow star on white usually fails that (around 1.5–2:1). Quick test: DevTools → Rendering → **Emulate vision deficiencies** → **Achromatopsia** (full greyscale), and ask whether you can still tell them apart. For the screen reader, the button needs `aria-pressed="true|false"` or a name that changes ("Star test" / "Unstar test").

### 3.6 Images of Text \[14:32\]–\[16:07\]

- **Rule:** if something *can* be shown as real text, don't use an image of text.

- **Exception: logos.** The HackerRank logo is an image, which is fine.

- Never seen on HRW so far, but check new pages (interviews, candidate site, IDEs).

- **How to test:** try to **select the text** with the mouse, or zoom to 200% (images of text blur), or inspect to see `<img>` / `background-image` / `<canvas>` /SVG with only paths.

> 💡 💡 1.4.5 is **AA**. Also accepted: text in an image that is **essential** (a
>
> screenshot of an error message in a tutorial, a font specimen). Images of text that *are* allowed still need **alt text** containing the same words (1.1.1).

### 3.7 Titles on Pages \[16:07\]–\[17:57\]

- Hover the **browser tab** (or read the `<title>` ): the title must match the page content.

- Examples: *Candidates* page → title should mention Candidates; *Interviews →* *Interview List* = "Interviews | HackerRank" ✅; *Templates* = "Interview Templates…" ✅; **Scorecards = "Interviews | HackerRank"** ❌. It should be "Scorecards – Interviews | HackerRank" or similar.

![Interview page’s browser-tab title](assets/session-13/s13-p15-img01.png)

> **AI image explanation (PDF page 15):** The browser tab tooltip reads “Interviews | HackerRank” above the interview list. It supplies the page-title example used in the manual-check discussion.

Hover the tab to see the page title. Fine for Interview List, but the same title reused on

Scorecards is a 2.4.2 failure.

> 💡 💡 **2.4.2 Page Titled (A) checks:** each view has a **unique, descriptive**
>
> title. In **single-page apps** the title must **update on route change** (open Templates, then Scorecards, and watch the tab). Best order is *specific →* *general* ("Scorecards – Interviews | HackerRank"). Modal steps and wizards benefit from step info ("Step 2 of 3 – Create Question"). Screen readers announce the title when the page loads, so it's the first thing a blind user hears.

### 3.8 Link Purpose (In Context) \[17:57\]–\[20:30\]

- Screen-reader testing is optional; an easy manual check: for every link, can you tell **where it goes** from the link text **plus its context** (same sentence, paragraph, list item, table cell, or the link's tooltip)?

- Example: **Test** → **Settings** → **General** → **Candidate facing language** tooltip: *"Changing the language would make certain changes in the test settings like* *the Emails and the Onboarding Tab. Click* ***here*** *to view the help article to know* *more."* It passes because the sentence explains the destination.

- If the tooltip said only "**Click here**", it would fail.

![Candidate-facing language help tooltip](assets/session-13/s13-p16-img01.png)

> **AI image explanation (PDF page 16):** A tooltip beside Candidate facing language explains that changing the language affects email and onboarding settings and offers a help article. It illustrates help content that must be reachable and understandable beyond a visual hover.

"Click here" passes 2.4.4 only because the surrounding sentence explains the destination. Better

link text would be "view the candidate language help article".

> 💡 ⚠ **Note – also check how the link is reached.** Context only counts if it is
>
> **programmatically determinable**, meaning in the same sentence, paragraph, list item, table cell or via `aria-describedby` . Screen-reader users often navigate by a **links list** (VoiceOver rotor `VO+U` , NVDA `Insert+F7` ), where "here" appears without context. That is allowed at A but fails **2.4.9 Link Purpose (Link Only) (AAA)** and is a usability problem. Also, a link **inside a hover tooltip** must be reachable by keyboard and the tooltip must stay open while you move to it (**1.4.13** **Content on Hover or Focus**, **2.1.1**). Test that explicitly.

### 3.9 Label in Name, Descriptive Labels and Visible Labels \[20:30\]– [24:55]

**Label in Name (2.5.3)** – covered by LNRSVD: the **visible label text must be part of** **the accessible name**, and the two should be consistent. Follow the L → N part of

the method and you've tested it.

**Descriptive Labels (2.4.6)** vs **Visible Labels (3.3.2)**:

- *Visible Labels*: a label must **exist**.

- *Descriptive Labels*: the label must be **descriptive enough**. This is subjective; designers decide wording, but testers should flag unclear labels.

**Visible Labels: the rule for data-entry inputs** `[22:08]` : every input (dropdown, form field, search box) must have **at least one of**:

1. a **visible label**, or

2. an **icon** that clearly conveys the purpose, or

3. a **placeholder** value.

Examples on **Interviews**:

- *Show* dropdown: has a visible label ✅. Without "Show" it would fail: no label, no placeholder (a value is already selected), no icon.

- *Filter* button: no visible label, but the **filter icon** conveys "filter" ✅.

- *Search* box: label "Search" + **magnifier icon** + **placeholder** "Search by title or candidate email" ✅, which would pass even without the icon.

![Interview table with repeated row content](assets/session-13/s13-p18-img01.png)

> **AI image explanation (PDF page 18):** The list contains interview titles, interviewers, Ready/Finished statuses, and links or View Report actions. These repeated relationships give context for checking semantic structure, useful labels, and link purpose.

Visible Labels in practice: "Show", "Search" and "Created in" have text labels; the filter and download buttons rely on icons, so each still needs an accessible name such as "Filter" or

"Download".

> 💡 ⚠ **Note – placeholders and icons: what WCAG accepts and what we**
>
> **should push for.**
>
> - A **placeholder alone** is weak. It disappears when typing, often fails **1.4.3** contrast, and is not reliably used as the accessible name by every screen reader. Many auditors (including WebAIM and the W3C tutorials) treat placeholder-only fields as a **3.3.2 failure** when the purpose isn't obvious. The team's rule accepts it; I'd log it as a *best-* *practice/minor* finding and recommend a persistent visible label.
>
> - An **icon-only** button satisfies "visible label" only if the icon is widely understood **and** it has an **accessible name** ( `aria-label="Filter"` ) for 4.1.2. A filter funnel with no name is announced as just "button", which fails.

> - **Descriptive enough** (2.4.6) also applies to **headings**, not just labels.

### 3.10 Semantics (1.3.1) – reading the axe Auditor article \[24:55\]– [32:11]

**Overview:** *elements of the user interface must be used according to their* *semantic meaning, not because of the way they visually appear.* Unlike the other checkpoints, this one is a **list of failure scenarios**. Read it and test those that apply.

![Deque Semantics checkpoint and examples](assets/session-13/s13-p19-img01.png)

> **AI image explanation (PDF page 19):** The highlighted guidance lists visually conveyed relationships that lack a programmatic equivalent, incorrect semantic markup, and missing navigation structure. It supplies examples for the additional manual semantics checks.

The axe Auditor 1.3.1 Semantics article. Sathwika advises reading only down to the three "visual relationship / colour" examples; the developer-only items are covered by other checkpoints.

Points she highlighted:

- **Text shown as deleted or inserted** must be identified to screen readers. Her HRW example: creating or deleting an interview inserts or removes a row,

and the screen reader should say "interview added" or "interview deleted" even though focus stays where it was.

- **Incorrect ARIA landmark / HTML sectioning element:** a developer concern, scanned automatically by other checkpoints, so you can ignore it here. The same goes for `<blockquote>` and similar markup.

- **Three visual-relationship examples** (her advice is to stop reading the article after these):

    1. **Chat interface**: a sighted user sees who wrote each message from bubble side or colour (as in Slack, where your messages are on one side). A screen-reader user must get the same information, e.g. "Interviewer: …", "Candidate: …".

    2. **Blog/YouTube-style comment threads**: replies are shown by **indentation** **only**, so screen-reader users don't know what replies to what. Use nested lists or headings.

    3. **A difference conveyed by colour** with enough contrast to pass 1.4.1 but **not conveyed to screen readers**. This is the same as Color as Information.

- **The base rule of the whole checklist** `[31:51]` : *anything interactive must be* *reachable by keyboard, and any information conveyed on the page must be* *readable by a screen reader.*

> 💡 ⚠ **Note – which SC does "interview deleted" belong to?** The
>
> *deleted/inserted text* scenario in 1.3.1 is about **text visually marked as** **deleted or inserted**, such as strikethrough prices, tracked changes or diff views. That should use `<del>` / `<ins>` or visible text such as " (removed)". An announcement after **adding or deleting a row** without moving focus is a **4.1.3 Status Messages (AA)** requirement: use `role="status"` / `aria-live="polite"` on the toast "Interview deleted". Both are worth testing; cite the right SC in the bug.

### 3.11 How to plan your testing so it stays fast \[32:45\]–\[36:31\]

- First do the **main checks thoroughly**:

    1. **Keyboard navigation**. One complete pass answers **about four** **checkpoints**, including Focus Order, Keyboard, No Keyboard Trap and Focus Visible.

    2. **Screen-reader checks with LNRSVD**. One complete pass answers **five to** **six checkpoints**: Name-Role-Value, Info & Relationships, Label in Name, Link Purpose, Descriptive Labels…

- **Then** go down the checklist and mark pass/fail from what you already observed. Don't repeat keyboard navigation once for Focus Order and again for Keyboard Trap.

- **Effort for the new items:** Semantics about 1 min (it comes from the SR pass), Data Tables + Lists about 1 min, Color as Information about 1 min. All new checkpoints together: **5–10 minutes extra per page**.

> 💡 💡 **A proven page-audit order (senior-tester version):**
>
> 1. Visual scan & inventory (components, hidden components, colours that carry meaning, media, tables, lists)
>
> 2. axe full + partial scans (Sessions 08, 12)
>
> 3. **Keyboard pass** (Tab/Shift+Tab/Enter/Space/Esc/arrows): 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 3.2.1, 1.4.13
>
> 4. **Screen-reader LNRSVD pass**: 1.1.1, 1.3.1, 2.4.4, 2.4.6, 2.5.3, 3.3.2, 4.1.2, 4.1.3
>
> 5. DevTools markup spot-checks (tables, lists, headings, landmarks, titles, lang)
>
> 6. Zoom/reflow/text-spacing/contrast tools (1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12)
>
> 7. Fill the checklist; log bugs with evidence.

### 3.12 Team queries (Axe\_Pro\_Tools\_Painpoints → Queries tab)

`[36:31]–[53:12]`

![Shared accessibility questions tracker](assets/session-13/s13-p22-img01.png)

> **AI image explanation (PDF page 22):** The Queries sheet records audit questions and reporters, with a question about Multiple Ways selected. It demonstrates documenting uncertain scope or interpretation decisions for review rather than silently guessing.

The team's running query log. Each question gets an owner and an answer; it's a good habit for

any audit team.

**Q1 – Are checkpoints marked "axe scanned" really caught by axe?** (Vinuthana) – Answered: that review produced the **ten new manual checkpoints** above.

**Q2 – Can the lobby be considered automatically updating content (needs** **refresh)?** – Sathwika will follow up with Vinuthana. *(Relevant SCs: 2.2.2 Pause,* *Stop, Hide for auto-updating content; 4.1.3 for status changes.)*

**Q3 – Reflow: our site doesn't support 320 px × 256 px** `[37:29]–[39:25]` . The reflow checkpoint asks you to set one of several viewport sizes (DevTools shows width × height) and confirm content is understandable and the UI doesn't break. Many HRW pages can't go that small, so **640 × 512** (or another listed size) is acceptable; 320 is "the ideal way".

> 💡 ⚠ **Note – reflow sizes. 1.4.10 Reflow (AA)** is defined at **320 CSS px**
>
> **width** (equal to 1280 px at 400% zoom) for vertical-scrolling content, and **256 CSS px height** for horizontal-scrolling content. Testing at 640 ×

> 512 (= 200% zoom) is useful but **does not prove 1.4.10**. If a page only works at 640, the honest result is *fail* (or *Partially Supports* in the ACR), possibly with a product decision recorded. Easiest method: browser window at 1280 px wide → zoom to 400% → check there's no two- dimensional scrolling and no lost content or functionality. Data tables, toolbars and code editors are allowed to scroll in two directions. See 🎓 Session 02 – Distinguishable (WCAG 1.4): Colour, Contrast, Resize, Reflow, Text Spacing & Hover Content.

**Q4 – For some pages we add** `<h1>` **for the screen reader. Is that OK for** **semantics/heading hierarchy?** `[39:32]–[41:31]` . On the **Users/Teams** page, the visible title ("Users", "Teams") should be the **h1**; sub-sections are h2 and so on. The auditor decides the level. Inspecting shows `<h1>Teams</h1>` ✅. Whether the screen reader says "heading level 1" or "h1" depends on the reader and its settings, so don't worry about that wording. This is covered by the **Headings** checkpoint.

![Inspecting the Teams heading markup](assets/session-13/s13-p24-img01.png)

> **AI image explanation (PDF page 24):** The Teams page is open with its title selected in DevTools as an h1. This connects the visible heading to its programmatic structure during manual review.

The page title "Teams" is coded as `<h1>` , inside a section labelled "Team Management Header".

That's correct heading semantics.

> 💡 💡 Headings tie to **1.3.1** (structure is programmatic) and **2.4.6** (headings
>
> are descriptive). Best practice is one `<h1>` per view and no skipped levels. Skipped levels aren't a WCAG failure by themselves, but they confuse users. A **visually hidden h1** (for screen readers only) is legitimate when the design has no visible page title; make sure it matches the visible context. Quick check: VoiceOver rotor `VO+U` → Headings, or the HeadingsMap extension.

**Q5 – Focus is not visible on the footer after "Skip to footer". Known decision?** `[41:31]–[42:26]` . No. Using the skip menu, *Main content* and *Header navigation* show a visible focus indicator (header focus is black on black, but present). If *Footer* gets no visible focus, it's a **violation**. *(2.4.7 Focus Visible (AA); possibly* *2.4.1 if focus doesn't actually move.)*

**Q6 – Multiple Ways: some pages have no header nav bar; Deque considered two** **of the methods. OK to pass?** `[42:26]–[45:28]` .

![Multiple Ways checkpoint and process exception](assets/session-13/s13-p25-img01.png)

> **AI image explanation (PDF page 25):** The guidance describes multiple routes to locate pages and highlights the exception for a page that is a result of, or step in, a process. The methodology lists navigation, search, sitemaps, tables of contents, and related-page lists.

2.4.5 Multiple Ways and its two "not applicable" exceptions, which explain why step pages

without a header nav are acceptable.

- On all **main pages** (Interviews, Candidates, Tests…) the **header navigation** must be visible so users can move between pages.

- Pages such as **Template detail**, **Add question** steps and **inside an interview** have no header nav. That is acceptable because **"the web page is the result** **of, or a step in, a process"**, and changing it is a product decision anyway. Mark as not a violation.

> 💡 💡 2.4.5 (AA) counts **site-wide** ways to *find* a page (nav menu + search,
>
> nav + site map…), not ways out of a single page. For HRW, header navigation plus the global "Search candidate" box and in-page links

> typically satisfy it for main pages. Write the "step in a process" rationale in your notes so it's traceable.

**Q7 – What data falls under Error Prevention (Legal, Financial, Data)?** `[45:35]–` `[47:37]` .

![Error Prevention checkpoint](assets/session-13/s13-p26-img01.png)

> **AI image explanation (PDF page 26):** The guidance concerns important legal, financial, test-response, or data-changing actions. Its methodology checks for a way to reverse, review/verify, or explicitly confirm the applicable transaction.

3.3.4 Error Prevention: submissions with legal, financial or test-response consequences must be

reversible, checked, or confirmed.

- The check is only for **important, significant, irreversible** actions, such as a long-term subscription. Users must be able to review, reverse or cancel.

- For HRW, Sathwika sees it applying only to the **self-serve payment / sales** **pages**, owned by Harshita and Jiaping.

> 💡 ⚠ **Note – HackerRank also has** ***exam responses*****.** The SC explicitly
>
> covers **"test responses"** ("student exam responses" in the Deque

> wording). For HackerRank the **candidate test submission** ("Submit test" / "End test") is a textbook 3.3.4 case: before final submission the candidate must be able to **review and correct**, **confirm**, or have the action **reversible**. Recruiter actions such as deleting an interview or a test with candidate data (unrecoverable data) are also in scope; the existing "Delete interview – are you sure?" modal is the *Confirmed* technique. Recommend adding the candidate-site submit flow to the Error Prevention row. (Understanding 3.3.4)

**Q8 – The pause/resume popup disables the IDE, but axe and Accessibility** **Insights show errors for the shadowed part** `[47:37]–[53:12]` . Priyanka shares her screen: in a candidate interview the IDE shows *"Saved your work. Pausing IDE"* and then *"Your IDE has been paused – You can resume your work and pick up* *where you left off. \[Resume IDE\]"*. Accessibility Insights showed **36 issues** for the IDE behind it.

![Paused IDE modal](assets/session-13/s13-p28-img01.png)

> **AI image explanation (PDF page 28):** A dialog says “Your IDE has been paused” and explains that work can resume where it stopped, with a Resume IDE button. It is a concrete custom-widget and modal-dialog example for checking meaningful announcements and operation.

The paused-IDE modal. While it is open, only the modal is tested; the dimmed IDE behind it is

disabled.

![Accessibility Insights custom-widget assessment](assets/session-13/s13-p29-img01.png)

> **AI image explanation (PDF page 29):** The assessment lists widget roles and accessible names, including a selected dialog named “Your IDE has been paused.” It shows a structured method for verifying custom-widget patterns and the information exposed to assistive technology.

Accessibility Insights for Web's guided Assessment. Useful for learning, but the team logs from

the 79-point checklist and axe so that results stay consistent.

Answers:

- The background is **disabled**, so it is **not expected to be accessible-checked** (contrast or anything else). **Test only the modal.**

- Run an axe **partial scan of the modal only** (Priyanka's showed 0 issues) and a **full-page scan** for the IDE separately at another time.

- Sathwika: **don't use Accessibility Insights for Web** for these reports. It produces many "manual review" items and **false positives**. Use the **79-point** **checklist + axe DevTools**.

- Priyanka saw an `aria-label` on the dialog and asked whether that is acceptable. Answer: don't judge by how it's coded ( `aria-label` vs `aria-` `labelledby` ). Turn on the **screen reader**, go to the dialog, and confirm the only interactive element, **Resume IDE**, is announced properly.

- Turning VoiceOver on: through *System Settings* or `Cmd + F5` ( `Fn + Cmd + F5` on some keyboards).

> 💡 ⚠ **Note – "background disabled" must be true for assistive**
>
> **technology too.** Ignoring background issues is right **only if** the background is really inert for everyone. Verify: (1) **Tab and Shift+Tab** **stay inside the modal** (2.1.2 / 2.4.3); (2) the screen reader **can't reach** the dimmed IDE with `VO+arrows` / NVDA browse mode, so the dialog has `aria-modal="true"` or the background has `inert` / `aria-hidden="true"` ; (3) focus moves **into** the dialog when it opens and returns sensibly on Resume; (4) the dialog has `role="dialog"` / `alertdialog` with a name ("Your IDE has been paused"). If the screen reader can wander into the background, those 36 issues become real. Also, inactive or disabled UI is exempt only from **contrast** (1.4.3/1.4.11), not from everything.

> 💡 💡 On Accessibility Insights: it's a free, reputable Microsoft tool. Its
>
> **FastPass** runs axe-core plus a tab-stops visualiser, and its guided **Assessment** is excellent for learning WCAG. Keeping team *logging* to one rule engine (axe) avoids duplicate or contradictory findings, but using Insights' **Tab stops** visualiser for your own keyboard pass is fine. Install steps are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>).

## 4. Tools shown in this session

> 💡 🔧 Full install & usage: 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). 🎥 = shown
>
> in the video; 📘 = general.

| Tool | Where in the video | How it was used / how to use it |
| --- | --- | --- |
| **Chrome DevTools – Elements**<br>**(Inspect)** | `[01:42]` aria-label<br>on filters; `[06:44]`<br>table tag; `[09:16]`<br>list tags; `[40:19]`<br>`<h1>Teams</h1>` | 🎥 Right-click → Inspect (or the<br>inspector arrow `Cmd+Shift+C` /<br>`Ctrl+Shift+C` ) → hover the<br>component → read tags and `aria-`<br>`*` . 📘 The **Accessibility** pane<br>(Elements → Accessibility) shows<br>the computed **Name, Role** and<br>states, which is exactly LNRSVD's<br>N/R/S. |
| **Chrome DevTools – Device**<br>**toolbar** | `[38:23]` reflow<br>resolutions | 🎥 With DevTools open, the width<br>× height readout shows the<br>viewport size. 📘 `Cmd+Shift+M` /<br>`Ctrl+Shift+M` → Responsive →<br>type 320 × 256 (or zoom to 400%<br>at 1280 px). |
| **Chrome DevTools –**<br>**Rendering** | 📘 not shown; useful<br>for 1.4.1 | ⋮ → More tools → Rendering →<br>*Emulate vision deficiencies* →<br>Achromatopsia/Protanopia to test<br>colour-only cues. |
| **Browser tab hover card** | `[16:30]` page titles | 🎥 Hover the tab to read the<br>`<title>` (Chrome shows a hover<br>card). |
| **VoiceOver (macOS)** | `[52:20]` how to turn<br>it on | 🎥 System Settings or `Cmd + F5` .<br>📘 `VO` = `Ctrl + Option` ; `VO+→`<br>next, `VO+Space` activate, `VO+U`<br>rotor (headings/links/form<br>controls), `VO+Cmd+H` next heading. |
| **axe DevTools – Partial scan** | `[50:19]` scan only<br>the paused-IDE<br>modal | 🎥 axe tab → Partial page scan →<br>select the modal → Scan. See<br>**Session 12**. |
| **axe Auditor (Deque)** | Throughout: 1.3.1.a<br>Semantics, 2.4.4.a<br>Link Purpose, 2.4.5.a<br>Multiple Ways,<br>2.5.3.a Label in<br>Name, 3.3.4.a Error<br>Prevention, 1.3.1.f<br>Lists, 1.4.1 Color | 🎥 Open the checkpoint link from<br>the report row → read *Overview* →<br>*Testing Methodology → Desktop*<br>*Web* → *Things to think about*. |
| **Accessibility Insights for**<br>**Web (Microsoft)** | `[48:41]` Priyanka's<br>36 issues; `[51:04]`<br>advice not to use for<br>logging | 📘 Chrome Web Store →<br>"Accessibility Insights for Web" →<br>Launchpad → FastPass /<br>Assessment / Ad hoc tools (Tab<br>stops). |
| **Google Sheets – report &**<br>**"Axe\_Pro\_Tools\_Painpoints"**<br>**(Queries tab)** | `[06:06]` new<br>manual rows;<br>`[36:40]` query log | 🎥 Status dropdown "Manual Test<br>– To do (new)"; query rows with<br>Reporter and "Answered". |

## 5. How to test it yourself – step-by-step checklist

**Setup**

Open the page, DevTools (Elements + Accessibility pane) and VoiceOver ( `Cmd+F5` ) or NVDA.

Inventory: interactive components, tables, lists, coloured indicators, images that might contain text, links, inputs.

**Keyboard pass (**≈ **4 checkpoints)**

Tab through everything: order logical, focus always visible, no traps, all actions possible; use skip links and confirm focus is visible on each target (including Footer).

**LNRSVD screen-reader pass (**≈ **5–6 checkpoints)**

For each interactive component, write down: **L** visible label read? **N** accessible name contains the visible label (2.5.3)? **R** correct role? **S** state announced and updated on change? **V** current value read? **D** whole announcement understandable?

For each link: purpose clear from text + context (2.4.4)? Also check the rotor/links list.

Trigger add/delete/save actions: is a status message announced (4.1.3)?

**Markup and visual checks for the new manual items**

**Data tables:** `<table>` / `<th>` (or a proper ARIA table/grid); table has a name; screen reader announces headers.

**Lists:** `<ul>/<ol>/<li>` ; announced as "list, N items".

**Color as information:** for every meaningful colour, is there a second cue (icon, text, weight, shape)? Greyscale check via Rendering. Screen reader conveys the state.

**Images of text:** try selecting text; zoom to 200%; inspect for `<img>` /canvas. Logos are excepted.

**Page title:** unique and descriptive for every view and tab, updates on route change.

**Visible labels:** every input has a visible label, a clear icon or a placeholder (prefer a visible label); icon-only buttons have an accessible name.

**Descriptive labels/headings:** wording makes sense out of context.

**Semantics:** chat or threaded content conveys authorship and reply structure to the screen reader; deleted or inserted text is identified; nothing relies on position, indentation or colour alone.

**Modals and special states**

Modal open → test only the modal, but verify the background is inert for keyboard **and** screen reader; partial-scan the modal.

**Close out**

Mark all related checkpoints from your passes; log bugs; add questions to the team's query log.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Visible label not part of<br>accessible name | 2.5.3 Label in<br>Name (A) | Major | `[Interviews] "Created in"`<br>`combobox named "Select`<br>`date range filter";`<br>`visible label missing from`<br>`accessible name` |
| Dropdown doesn't<br>announce<br>expanded/collapsed | 4.1.2 (A) | Major | `[Interviews > Show] aria-`<br>`expanded not updated when`<br>`list opens` |
| Data grid built from<br>`<div>` s | 1.3.1 (A) | Major | `[Candidates] Candidate`<br>`list table not coded as`<br>`table; headers not`<br>`announced` |
| `role="grid"` without<br>arrow-key navigation | 4.1.2 (A) / 2.1.1<br>(A) | Minor | `[Teams > Users] Table`<br>`uses role=grid but arrow`<br>`keys do not move between`<br>`cells` |
| Bulleted items not in a<br>list | 1.3.1 (A) | Minor | `[Test settings] Feature`<br>`bullets coded as <div>,`<br>`not announced as list` |
| Starred state shown<br>only by yellow | 1.4.1 (A) / 1.4.11<br>(AA) | Minor | `[Tests] Starred test`<br>`indicated by colour only;`<br>`star contrast 1.6:1` |
| Star toggle doesn't<br>announce pressed<br>state | 4.1.2 (A) | Major | `[Tests] Star button`<br>`missing aria-pressed; SR`<br>`can't tell starred from`<br>`unstarred` |
| Heading rendered as<br>image | 1.4.5 (AA) | Minor | `[Landing] Hero headline`<br>`is an image of text` |
| Duplicate / wrong page<br>title | 2.4.2 (A) | Minor | `[Interviews > Scorecards]`<br>`Page title remains`<br>`"Interviews \| HackerRank"` |
| "Click here" link with<br>no context | 2.4.4 (A) | Minor | `[Test settings] Help link`<br>`"here" lacks context in`<br>`links list` |
| Input with no label, icon<br>or placeholder | 3.3.2 (A) | Major | `[Interviews] "Show"`<br>`dropdown has no visible`<br>`label once value is`<br>`selected` |
| Icon-only button with<br>no name | 4.1.2 (A) | Major | `[Interviews] Filter icon`<br>`button announced as`<br>`"button"` |
| Add/delete success not<br>announced | 4.1.3 (AA) | Major | `[Interviews] "Interview`<br>`deleted" toast not`<br>`announced to screen`<br>`readers` |
| Chat messages lack<br>author info for SR | 1.3.1 (A) | Major | `[Interview chat] Message`<br>`author conveyed only by`<br>`bubble position` |
| Focus not visible after<br>"Skip to footer" | 2.4.7 (AA) | Major | `[Global] Focus indicator`<br>`missing on footer after`<br>`using Skip to footer` |
| Page breaks at 320<br>CSS px | 1.4.10 (AA) | Major | `[Library] Content`<br>`requires horizontal`<br>`scrolling at 320 px width` |
| Candidate can't review<br>before final submit | 3.3.4 (AA) | Major | `[Candidate test] No`<br>`review/confirm step before`<br>`"Submit test"` |
| Modal background<br>reachable by SR | 1.3.1 / 2.4.3 (A) | Major | `[Interview IDE] Screen`<br>`reader can browse dimmed`<br>`IDE behind "IDE paused"`<br>`dialog` |

## 7. Interview / revision questions

1. **What does LNRSVD stand for and why use it?** Label, Name, Role, State, Value, Descriptive enough. One structured screen-reader pass per component answers several checkpoints (4.1.2, 1.3.1, 2.5.3, 2.4.6, 2.4.4) at once.

2. **What's the difference between a visible label and an accessible name?** The visible label is on-screen text. The accessible name is what the browser computes and exposes to AT (from `aria-labelledby` &gt; `aria-label` &gt; `<label>` &gt; content &gt; `title` ). `aria-label` overrides the visible label.

3. **Why could** `aria-label="Select date range filter"` **on a control visibly labelled** **"Created in" be a bug?** The visible text isn't in the accessible name, which fails 2.5.3 Label in Name and breaks voice-control commands.

4. **How do you test Data Tables quickly?** Inspect: `<table>` , `<th>` (with scope), a name/caption; optionally check the screen reader announces column headers when moving between cells.

5. **What is the "photocopy test" for 1.4.1?** If a greyscale printout keeps all the information, colour isn't the only cue. In DevTools, use Rendering → Emulate vision deficiencies → Achromatopsia.

6. **What's the only exception to Images of Text you'll usually see?** Logos (and text where the presentation is essential).

7. **Is "Click here" ever acceptable?** At Level A (2.4.4), yes, if the surrounding sentence or paragraph makes the destination clear. At AAA (2.4.9) and for good UX, no.

8. **Which SC requires "Interview deleted" to be announced without moving** **focus?** 4.1.3 Status Messages (AA).

9. **What viewport proves 1.4.10 Reflow?** 320 CSS px wide (1280 px at 400% zoom) for vertical-scrolling content; 256 CSS px tall for horizontal-scrolling content.

10. **When is Multiple Ways (2.4.5) not applicable?** When the page is the result

of, or a step in, a process (e.g. wizard steps), or isn't part of a set of pages.

11. **Does 3.3.4 apply to an online coding test?** Yes. It explicitly covers test

responses, so the candidate must be able to review/correct, confirm, or reverse the final submission.

12. **When can you ignore accessibility issues behind a modal?** Only when the

background is genuinely inert: keyboard focus is trapped in the modal and the screen reader can't reach the background ( `aria-modal` , `inert` ).

## 8. 🧪 Hands-on task – "LNRSVD audit + the ten new manual checkpoints"

**Objective:** apply the LNRSVD method and all ten new manual checkpoints to real pages, and produce checklist results plus bug reports like the team's.

**Sites (verified working):**

- **Deliberately broken:** [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>) and [https://broken-workshop.dequelabs.com/](<https://broken-workshop.dequelabs.com/>) and [https://inaccessible-](<https://inaccessible-website.netlify.app/>) [website.netlify.app/](<https://inaccessible-website.netlify.app/>)

- **Before/after pair for tables, titles and labels:** [https://www.w3.org/WAI/demos/bad/before/home.html](<https://www.w3.org/WAI/demos/bad/before/home.html>) , [https://www.w3.org/WAI/demos/bad/before/tickets.html](<https://www.w3.org/WAI/demos/bad/before/tickets.html>) (table page) and

[https://www.w3.org/WAI/demos/bad/before/survey.html](<https://www.w3.org/WAI/demos/bad/before/survey.html>) (form), compared with the `/after/` versions (replace `before` with `after` in the URL)

- **Real site for colour, titles and links:** [https://www.flipkart.com/](<https://www.flipkart.com/>) or [https://www.amazon.in/](<https://www.amazon.in/>) (filters, ratings, offers)

- **Reference "good" markup:** [https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/table/](<https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/table/>)

**Tools:** Chrome DevTools (Elements + Accessibility pane, Rendering → Emulate vision deficiencies, device toolbar), VoiceOver or NVDA, axe DevTools for comparison. See 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) and the LNRSVD template in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

**Steps:**

1. **LNRSVD table (40 min).** On the W3C *before* Survey page and the Mars demo, pick **8 interactive components** (inputs, dropdowns, buttons, links). For each record L / N / R / S / V / D as heard from the screen reader and as shown in the Accessibility pane. Mark any 2.5.3 mismatch.

2. **Data tables & lists (15 min).** On *before/tickets.html* vs *after/tickets.html*, inspect the tables: `<th>` ? scope? caption? Find 2 lists (nav menus count) and check `<ul>/<li>` .

3. **Color as information (15 min).** On Flipkart/Amazon (ratings badges, "in stock" text, offer tags) and the Mars demo, find 3 colour-coded indicators. Apply Achromatopsia emulation. Is there a second cue? What does the screen reader say?

4. **Images of text (10 min).** On the W3C *before* pages, find text rendered as images (try selecting it). Which are logos?

5. **Titles (10 min).** Visit 5 pages on one site; record each tab title. Are they unique and descriptive? On an SPA view, does the title change when you navigate?

6. **Link purpose (10 min).** List 5 ambiguous links ("click here", "more", "read more"). Is context in the same sentence or paragraph? Check them in the rotor/links list.

7. **Visible/descriptive labels (15 min).** On the *before* Survey page and broken- workshop, list every input. Visible label, icon or placeholder? Is the label

descriptive? Do icon buttons have names?

8. **Semantics (10 min).** Find one place where meaning is shown only by layout (indentation, position, colour). Explain what a screen-reader user misses.

9. **Bonus – reflow (10 min):** at 1280 px wide, zoom to 400% on one page; note any horizontal scrolling or lost content.

**Expected findings (hints):** the W3C *before* site has images of text (navigation and headings), poor table headers and unlabeled form fields, all fixed in *after*. The Mars demo has unnamed custom controls and visible labels missing from accessible names. E-commerce sites often show ratings or discounts by colour badge with weak screen-reader text. Expect at least one duplicate or unhelpful page title.

**Deliverable:**

- An **LNRSVD sheet** (Component | L | N | R | S | V | D | Pass/Fail | SC)

- A **10-row checklist** (one row per new manual checkpoint) with Pass / Fail / N/A for each site, with evidence notes

- **At least 6 bug reports** in the team template (title `[Page > Component] …` , SC + level, steps, actual, expected, AT/browser, evidence)

**Time estimate:** about 2.5–3 hours.

✅ **You are done when…** every one of the ten checkpoints has a result with evidence for at least one site, you have found at least one **2.5.3 Label in Name** mismatch with the Accessibility pane as proof, and you can explain to a colleague in two minutes how one keyboard pass plus one LNRSVD pass covers most of the checklist.

## 9. Key takeaways

- **LNRSVD** (Label → Name → Role → State → Value → Descriptive) is the team's single screen-reader method. One pass per component answers 4.1.2, 1.3.1, 2.5.3, 2.4.6 and 2.4.4 together.

- The accessible name is **computed**, and `aria-label` **replaces** the visible label. A visible label missing from the name fails **2.5.3**. Check this on every labelled control.

- Ten checkpoints are now **manual** because axe covers them only partly: tables and lists (inspect markup), colour as information (second cue + SR state), images of text (logos excepted), titles (unique per view, e.g. Scorecards bug), link purpose (context counts), visible/descriptive labels (label, icon or placeholder; prefer a visible label).

- Plan your audit as **one thorough keyboard pass + one LNRSVD pass**, then fill the checklist. The new checks add only **5–10 minutes per page**.

- Query answers to remember: reflow is officially **320 px** (640 px is a fallback, not proof); **h1 vs "heading level 1"** wording depends on the screen reader; missing focus after **Skip to footer** is a 2.4.7 bug; **Multiple Ways** doesn't apply to steps in a process; **Error Prevention** applies to payments *and* candidate test submissions.

- For modals, test **only the modal**, but first prove the background is **inert** to keyboard and screen reader. Log from the **79-point checklist + axe**, not Accessibility Insights.

## Links preserved from PDF

- <https://app.notion.com/p/Session-05-Screen-Reader-Testing-with-VoiceOver-Read-mode-Focus-mode-LNRSVD-409a50e0dca381aa9cf5e4a38a50ed68?pvs=21>
- <https://app.notion.com/p/Session-04-Enough-Time-Seizures-Navigable-WCAG-2-2-2-3-2-4-409a50e0dca381bda506cd59f5f49071?pvs=21>
- <https://app.notion.com/p/Session-02-Distinguishable-WCAG-1-4-Colour-Contrast-Resize-Reflow-Text-Spacing-Hover-Cont-409a50e0dca38137aaeeea50f3569c87?pvs=21>
- <https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html>
