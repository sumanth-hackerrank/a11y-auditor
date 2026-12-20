<!-- Converted from: Session 07 – Pointer Accessible (WCAG 2 5) & Adapt 409a50e0dca381b68584f171399855f8.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 07 – Pointer Accessible (WCAG 2.5) & Adaptable (WCAG 1.3)

> 💡 🎯 **What you will learn:**
>
> - The four **Pointer Accessible** checks from the team's checklist: **pointer gestures**, **pointer cancellation**, **label in name** and **motion** **actuation** (WCAG 2.5.1 – 2.5.4), plus the two WCAG 2.2 additions you must also know (2.5.7, 2.5.8)
>
> - The **Adaptable** guideline (WCAG 1.3): how to check that tables, headings, lists and form groups are coded with real **semantic HTML**, using nothing more than *Inspect*
>
> - How to test **reading order**, **sensory characteristics** (visual and sound cues), **orientation** (with Chrome DevTools at 1366 × 768) and **identify input purpose**
>
> - How Deque logged real HackerRank failures such as "Instructions rely on ability to see"
>
> - Which checkpoints the team treats as *third-party open issues* or *not* *tested*, and why
>
> 🎥 Source: `A11ySession7.mp4` · Duration 28:49 · Presenter: Sathwika (question from Vinuthana)

**Before you start:** read 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) if terms like WCAG, success criterion or screen reader are new. Install steps for every tool are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). Keyboard shortcuts and the full WCAG A/AA matrix are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

## 1. Session summary

This is the last session in the series that walks through the team's **79-checkpoint** **accessibility checklist** (the Deque *axe Auditor* checkpoints for HackerRank). Two sections had been kept aside until the end, and Sathwika covers both. The first is **2.5 Pointer Accessible**. She explains *path-based* and *multi-point* gestures and why every function must also work with a simple single click or tap (2.5.1). The HackerRank **whiteboard** fails this, and the team tracks it as a third-party open issue. She then explains *down events* and *up events*, and why the whiteboard still **passes** pointer cancellation (2.5.2): the shape is only drawn when the mouse is released, and the Delete key undoes it. She also covers making the visible label part of the accessible name (2.5.3) and making shake or tilt features optional (2.5.4). The second is **1.3 Adaptable**. The method is simple: right-click → **Inspect** and confirm that a table really uses `<table>/<tr>/<th>/<td>` , that a heading really uses `<h1>` – `<h6>` (or `role="heading"` ), that a list really uses `<ul>/<ol>/<dl>` with `<li>` , and that related radio buttons are grouped with `<fieldset>` / `<legend>` when the individual labels are not enough. She then covers reading order (test it with a screen reader), visual and sound cues, shown with two real Deque bug screenshots, device orientation (Chrome DevTools responsive mode at 1366 × 768, then rotate), and identify input purpose, which the HackerRank design- system team owns and the QA team does not test.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Pointer** | Anything that points and clicks: a<br>mouse, a finger on a touch<br>screen, a stylus or pen. | Clicking a button with a mouse,<br>tapping it on a phone. |
| **Single-pointer**<br>**action** | One point of contact with no<br>path: a click, tap, double-click or<br>long-press. | Clicking "Zoom in +" instead of<br>pinching. |
| **Path-based**<br>**gesture** | A gesture where the *route*<br>between start and end matters,<br>not only the end points. | Swiping, drawing with the<br>whiteboard pencil, a swipe-to-<br>unlock pattern. |
| **Multi-point**<br>**gesture** | A gesture that needs two or more<br>fingers at once. | Pinch-to-zoom, two-finger rotate. |
| **Down event / Up**<br>**event** | *Down* = the moment you press<br>the mouse button or touch the<br>screen. *Up* = the moment you<br>release it. | `mousedown` / `pointerdown` and<br>`mouseup` / `pointerup` / `click` in<br>JavaScript. |
| **Pointer**<br>**cancellation** | You can "change your mind"<br>mid-click: slide off a button<br>before releasing and nothing<br>happens, or undo the action. | Press a Delete button, drag off it,<br>release: nothing is deleted. |
| **Accessible name** | The name assistive technology<br>announces for a control,<br>computed from text content,<br>`aria-label` , `aria-labelledby` ,<br>`<label>` and similar sources. | NVDA says "Created in, combo<br>box". |
| **Label in Name** | The visible text label must be part<br>of (ideally the start of) the<br>accessible name. | Visible "Search", accessible name<br>"Search candidates". Pass. |
| **Motion actuation** | Triggering something by moving<br>the device (shake, tilt) or by body<br>gestures a camera or sensor<br>detects. | "Shake to undo" on a phone. |
| **Semantics /**<br>**semantic HTML** | Using the HTML element that<br>*means* what the thing is, so<br>browsers and screen readers<br>understand it. | A real `<h2>` instead of a bold<br>`<div>` . |
| **Info and**<br>**Relationships** | WCAG 1.3.1: structure you can<br>*see* (tables, headings, lists,<br>groups) must also be in the *code*. | A screen reader says "table with 5<br>rows and 4 columns". |
| `<fieldset>` **/**<br>`<legend>` | HTML elements that group<br>related form controls, with a<br>caption (the legend) that is read<br>with each control. | "Share tests across teams,<br>grouping. No Access, radio<br>button, 1 of 3." |
| **Reading order /**<br>**Meaningful**<br>**sequence** | The order in which a screen<br>reader reads the content (DOM<br>order) must keep the meaning. | Table rows are read before the<br>pagination under the table. |
| **Sensory**<br>**characteristics** | Shape, colour, size, visual<br>location, orientation or sound.<br>Instructions must not depend<br>*only* on these. | "Click the round icon" with no<br>other text. Fail. |
| **Orientation** | Portrait (tall) or landscape (wide).<br>The page must work in both<br>unless one is essential. | A bank cheque-deposit camera<br>view can be landscape-only. |
| **Input purpose /**<br>`autocomplete` | Fields that collect the user's *own*<br>personal data must say, in code,<br>what they are for, so browsers<br>and AT can autofill or add icons. | `<input type="email"`<br>`autocomplete="email">` |
| **Third-party open**<br>**issue** | A known failure in a component<br>HackerRank embeds but does<br>not build. It is logged and tracked<br>but not fixed by the product<br>team. | The whiteboard drawing tool. |
| **Checkpoint** | Deque's name for one test step in<br>the axe Auditor. One WCAG SC<br>can be split into several (1.3.1.a,<br>1.3.1.b ...). | "1.3.1.b Data Tables" |

## 3. In-depth notes

### 3.0 Context: where we are in the checklist \[00:00\]

The team tracks accessibility using the **79-checkpoint checklist** that Deque (the accessibility vendor that audited HackerRank) built in its **axe Auditor** tool. Each checkpoint page has an **Overview**, a **Testing Methodology** (step by step), the **Required Senses** (which senses a user needs, e.g. sight or hearing, if the content fails), notes on **Assistive Technology** and links to **Related Techniques**. Internally the team mirrors the same list in a Google Sheet named *"79 - Accessibility*

*Checklist Sample Report"*, with a tab for the checklist, one for issues reported and one for open issues at sign-off.

![Accessibility checklist sections in Google Sheets](assets/session-07/s07-p05-img01.png)

> **AI image explanation (PDF page 5):** The checklist shows sections for Distinguishable, Keyboard Accessible, Enough Time, and Seizures, with result dropdowns alongside their checkpoints. It situates the remaining manual checks within the course’s working report.

The team's checklist sheet: one row per checkpoint, a status drop-down to fill in per page, and

separate tabs for reported issues and issues still open at sign-off.

Earlier sessions covered every other section. Session 7 covers the two sections left: **2.5 Pointer Accessible** and **1.3 Adaptable**.

### 3.1 SC 2.5.1 Pointer Gestures (Level A) \[00:23\]

![Pointer Gestures checkpoint](assets/session-07/s07-p06-img01.png)

> **AI image explanation (PDF page 6):** The guidance calls for single-pointer alternatives to applicable path-based or multipoint gestures. It defines the gesture types and explains the essential-gesture exception.

Deque's checkpoint page. Read the definitions of path-based and multipoint gestures at the

bottom. They decide whether this SC applies at all.

**Two terms first**

- **Path-based gesture**: the *intermediate points* matter, not only start and end. Sathwika's examples were dragging the scrollbar thumb down the page and drawing with the **pencil tool on the HackerRank whiteboard**. A plain click (open/close) is *not* path-based.

- **Multi-point gesture**: two or more fingers at once, e.g. **pinch to zoom in/out** on a phone.

**The rule:** *All functionality that uses a multipoint or path-based gesture can also be* *operated with a single pointer, without a path-based gesture, unless the gesture is* *essential.*

So the gesture may exist, but there must be an alternative: buttons for "zoom in / zoom out", "previous / next" arrows next to a swipeable carousel, a "+ / −" stepper next to a slider. This helps people with **motor (motion) disabilities**, tremors, people using a head pointer, mouth stick or eye-tracking, and anyone using a device with one hand.

> 💡 ⚠ **Note: what 2.5.1 does** ***not*** **cover.** Two common points of confusion:
>
> 1. **Dragging the scrollbar** is a browser/OS feature, and the user can scroll with the wheel or keys instead, so it is out of scope. Deque's notes say gestures that belong to the operating system or user agent are not covered.
>
> 2. **Dragging** (drag-and-drop, moving a slider thumb) where only the start and end points matter is *not* a path-based gesture. It is covered by the newer **SC 2.5.7 Dragging Movements (AA, WCAG 2.2)** (see 3.5 below).
>
> Free-hand drawing with a pencil is a true path-based gesture, but drawing is arguably **essential** for a free-hand drawing tool. The *shapes*, *move* and *resize* functions are where an alternative is expected (e.g. inserting a shape by clicking, or arrow keys to move it).

**HackerRank status (from the video):** the **whiteboard** in Interviews and Tests depends on path-based and multi-point gestures throughout, so it has **open** **accessibility violations**. Because it is a third-party component, the team logged it as a **third-party open issue** and kept it aside.

**How to test 2.5.1**

1. List every place where something can be swiped, pinched, drawn, dragged along a path, or rotated with two fingers (carousels, maps, image zoom, whiteboards, sliders, swipe-to-delete rows on mobile).

2. For each one, try to do the same thing with **only single clicks/taps**: buttons, arrows, menus, keyboard.

3. **Pass:** an equivalent single-pointer method exists. **Fail:** the only way is the gesture. **N/A:** no such gestures on the page (common on HackerRank desktop pages).

**Bug example:** *"\[Whiteboard\] Moving a drawn shape requires a path-based drag;* *no single-pointer alternative is available – WCAG 2.5.1 (A)".*

### 3.2 SC 2.5.2 Pointer Cancellation (Level A) \[03:46\]

![Pointer Cancellation checkpoint](assets/session-07/s07-p08-img01.png)

> **AI image explanation (PDF page 8):** The methodology lists ways to prevent unintended pointer activation, including avoiding activation on the down-event, allowing abort or undo, or reversing on the up-event. It also discusses essential exceptions.

The three ways to pass: No Down-Event, Abort or Undo, Up Reversal. Only one of them needs to

be true.

**Down event vs. up event:** when you press the mouse button (or touch the screen), that is the **down event**. When you release, that is the **up event**. Sathwika demonstrated this by selecting text: press = down, release = up.

**Why it matters:** people with tremors, low vision or limited dexterity often press the wrong target by accident. If the action fires on the *down* event, they can't escape it. If it fires on *up*, they can slide the pointer away before releasing and nothing happens. This is the same "forgiving" behaviour every native OS button has.

**The rule:** for functionality operated with a single pointer, **at least one** of these is true:

| Option | What it means | Example |
| --- | --- | --- |
| **No down-event** | The action is not triggered on the<br>down event. | A normal `<button>` with a `click`<br>handler. `click` fires on up. |
| **Abort or undo** | It fires on up, *and* you can abort<br>before finishing or undo<br>afterwards. | Drag a file, press Esc to cancel; or<br>an "Undo" toast after delete. |
| **Up reversal** | The up event reverses what the<br>down event did. | Press-and-hold to preview, release<br>to hide (like hold-to-talk). |
| **Essential**<br>(exception) | Down is required. | A piano keyboard app (the note<br>must play on press), a shooting<br>game. |

**Demo on the HackerRank whiteboard** `[05:59]` **:** Sathwika created an interview, opened the **Whiteboard**, picked the rectangle tool and dragged out a rectangle.

![Whiteboard with shape palette open](assets/session-07/s07-p09-img01.png)

> **AI image explanation (PDF page 9):** The interview whiteboard displays a top toolbar and a right-hand palette of shapes and symbols. These drawing interactions provide examples for evaluating pointer gestures and alternatives.

The rectangle only appears once the mouse is released (up event), and pressing Delete removes

it, so "Abort or Undo" holds.

![Whiteboard canvas and drawing controls](assets/session-07/s07-p10-img01.png)

> **AI image explanation (PDF page 10):** A second whiteboard view shows its empty canvas, shape palette, zoom, and undo/redo controls. The screenshot supports examining how drawing actions can be cancelled or reversed.

Watch the press (down), drag, and release (up). The shape is committed on release.

Verdict: the action completes on **up** and the **Delete** key undoes it, so the second condition holds and the checkpoint **passes** for the whiteboard. In the rest of HackerRank she noted there are no other custom down/up interactions.

**How to test 2.5.2**

1. For every clickable control, especially custom ones ( `div` s with handlers, drag handles, "hold" buttons, menus that open on press), **press the mouse button** **and hold it**. Did something already happen? If yes, note it.

2. While still holding, **move the pointer off the control** and release. The action should *not* happen.

3. If it did happen, check whether there is an **undo** (Ctrl+Z, Undo button, confirmation dialog for destructive actions).

4. Quick code check: in DevTools → Elements → **Event Listeners** tab, look for `mousedown` / `pointerdown` / `touchstart` handlers that do the real work.

**Pass example:** a Delete button that only fires after release, with a confirmation dialog. **Fail example:** a custom drop-down menu item that navigates on `mousedown` ,

so slipping onto it navigates immediately.

### 3.3 SC 2.5.3 Label in Name (Level A) \[07:49\]

![Label in Name checkpoint](assets/session-07/s07-p11-img01.png)

> **AI image explanation (PDF page 11):** The guidance says a control’s accessible name should match or include its visible text label. This allows users, including people using speech input, to refer to controls by the words they can see.

Deque's notes: this applies only to controls with a visible text label, and the best practice is that

the accessible name starts with the visible text.

Sathwika had already covered this in the screen-reader session. Here it is shown as its own SC. Example on the **Interviews list**: the filter labelled **"Created in"** must have an accessible name that contains "Created in". With NVDA or VoiceOver on, the announcement should include the same words you see.

**Why:** a **speech-input user** (Dragon NaturallySpeaking, Voice Control on Mac/iOS, Voice Access on Android) says *"Click Created in"*. If the accessible name is "Date filter", the command fails. Screen-reader users who work alongside sighted colleagues also need the same words ("click the Search button").

**Rules of thumb (from the Deque page + WCAG understanding doc):**

- The accessible name must **contain** the visible label text, in the same word order. Best practice: it **starts** with it.

- Case and punctuation don't matter. Extra words after are fine: visible "Send", name "Send message" passes. Visible "Send", name "Submit" fails.

- **Icon-only buttons** have no visible *text* label, so 2.5.3 doesn't apply (but 1.1.1 and 4.1.2 still need an accessible name).

- A **placeholder** that is the only visible text counts as the label for this check.

**How to test:**

1. Inspect the control → DevTools **Accessibility** pane → read **Computed** **Properties** → **Name**. Or use **ANDI** (focusable elements module), which shows the accessible name next to each control (see the 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>)).

2. Compare it with the visible text.

3. Optional: on a Mac, turn on **Voice Control** and say "Click &lt;visible label&gt;".

**Bug example:** *"\[Interviews list\] 'Created in' filter has accessible name 'Date range* *picker'; visible label not included – WCAG 2.5.3 (A)". Fix:* `aria-label="Created in"` *or* *reference the visible label with* `aria-labelledby` *.*

### 3.4 SC 2.5.4 Motion Actuation (Level A) \[09:08\]

Functionality triggered by **device motion** (shaking, tilting) or **user motion** **detected by sensors** (waving at a camera) must meet **both** of these:

1. It can be **operated by normal UI controls** as well (a button does the same thing), **and**

2. The motion response can be **disabled** to prevent accidental triggering.

Exceptions: the motion is supported through an accessibility-supported interface (e.g. a switch device), or motion is **essential** (a pedometer, a "level" app).

**Who it helps:** people whose devices are mounted on a wheelchair (they can't shake or tilt them), and people with tremors who would trigger "shake to undo" by accident.

**How to test:** Deque's methodology notes you need a **real phone or tablet** with motion sensors. Look for shake-to-refresh/undo, tilt-to-scroll, camera gesture

features. On HackerRank desktop web this is almost always **N/A**. Note that geolocation, and motion only used to rotate the screen, are not in scope.

### 3.5 Pointer SCs not covered in the video (but you must know them)

The 79-checkpoint list in the video was built around WCAG 2.1. If your project's target is **WCAG 2.2 AA**, add these:

| SC | Level | What it requires | How to test |
| --- | --- | --- | --- |
| **2.5.7 Dragging**<br>**Movements** | AA (2.2) | Anything done by<br>dragging (drag-and-drop<br>lists, Kanban cards,<br>sliders, resizing) also<br>works with single<br>clicks/taps, unless<br>dragging is essential. | Try to reorder or move<br>with click-select then<br>click-target, arrow<br>buttons, or a "Move to…"<br>menu. Keyboard support<br>alone is *not* enough for<br>this SC. |
| **2.5.8 Target**<br>**Size (Minimum)** | AA (2.2) | Click/tap targets are at<br>least **24 × 24 CSS px**, or<br>have enough spacing so<br>that a 24 px circle around<br>each doesn't overlap<br>another. Inline links in text<br>are exempt. | Inspect the element's<br>box size in DevTools; use<br>the Accessibility Insights<br>"Target size" check or a<br>24 px overlay<br>bookmarklet. |
| 2.5.5 Target Size<br>(Enhanced) | AAA | 44 × 44 px. | Not usually required. |
| 2.5.6 Concurrent<br>Input<br>Mechanisms | AAA | Don't block mouse when<br>touch is available (or vice<br>versa). | Not usually required. |

> 💡 ⚠ **Note:** the whiteboard's drag-to-move and resize handles would also
>
> be **2.5.7** failures under WCAG 2.2. Log them against 2.5.7 rather than 2.5.1 if your audit is 2.2-based.

### 3.6 Guideline 1.3 Adaptable: the idea \[10:23\]

Guideline 1.3 says: *create content that can be presented in different ways (for* *example a simpler layout, or read aloud) without losing information or structure.* A screen reader, a reader mode or a custom stylesheet can only do that if the **structure is in the code**, not only in the CSS. Most of the work is checking that developers used the right HTML elements. Sathwika's tool for nearly all of it was **right-click** → **Inspect** in Chrome.

### 3.7 SC 1.3.1 Info and Relationships (Level A)

Deque splits 1.3.1 into several checkpoints: 1.3.1.a Semantics, .b Data Tables, .c Programmatic Labels, .d Group Related Form Elements, .e Headings, .f Lists.

**1.3.1.a Semantics (the catch-all)** `[10:32]`

![Semantics checkpoint with failure examples](assets/session-07/s07-p14-img01.png)

> **AI image explanation (PDF page 14):** The highlighted guidance lists information and relationships that may be conveyed visually but lack programmatic equivalents. Examples include unmarked text, icons without equivalent text, incorrect semantic markup, and missing navigation semantics.

This checkpoint is a list of unrelated failure cases. Read each one and ask "does this happen on

my page?"

This checkpoint is a **bucket** for every 1.3.1 failure that doesn't fit tables, labels, headings or lists. Sathwika's advice: **read each bullet**, decide whether it applies to your page, and if it does, verify it. Her example bullet: *text shown visually as*

*deleted or inserted (strikethrough, highlight) is not identified to screen readers* → it should use `<del>` / `<ins>` (or `<s>` / `<mark>` + visually hidden text). Other typical items on the Deque list, explained:

- Relationships shown only visually, e.g. a chat transcript where colour or indentation shows who said what → use list markup, headings or visually hidden "You said:" text.

- **Landmarks** missing or misused ( `<header>` , `<nav>` , `<main>` , `<footer>` or `role="navigation"` etc.).

- `role="presentation"` / `role="none"` placed on something that does carry meaning (e.g. a real table).

- **Emphasis** shown only by styling where it changes meaning (use `<strong>` / `<em>` ).

- Navigation menus not marked up as a list or `role="menu"` / `navigation` when they look like a group.

**1.3.1.b Data Tables** `[11:38]`

A developer can build something that *looks* like a table from `<div>` s and CSS grid. Sighted users can't tell the difference, but a screen reader can't announce "row 3, column 'Status'". So: **inspect and hover the table**, and confirm these elements are used.

| Element | Purpose |
| --- | --- |
| `<table>` | The table itself. |
| `<tr>` | Table row. |
| `<th>` | Header cell (column or row header), ideally with<br>`scope="col"` / `scope="row"` . |
| `<td>` | Data cell. |
| `<caption>` (best<br>practice) | A visible title for the table. |

ARIA equivalents are also valid: `role="table"` or `role="grid"` , `role="row"` , `role="columnheader"` / `role="rowheader"` , `role="cell"` / `role="gridcell"` .

![Inspecting interview-table header semantics](assets/session-07/s07-p16-img01.png)

> **AI image explanation (PDF page 16):** Chrome highlights the interview table’s header row while the Elements panel shows table, rowgroup, row, and cell markup. It illustrates checking that visual data relationships are represented in the DOM.

On the Interviews list page the DOM shows a real `<table aria-label="Interview List Table"` `role="grid">` with `<thead>` , `<tbody>` , `<tr role="row">` and `<td role="gridcell">` . This is semantic table markup, so it passes. Notice also the `aria-live="polite"` "Interview list updated" message.

![Interview list in a narrow emulated viewport](assets/session-07/s07-p17-img01.png)

> **AI image explanation (PDF page 17):** Chrome’s device toolbar shows a narrow portrait-like viewport with only part of the interview page visible. This is a responsive-view demonstration for checking layout and orientation behaviour.

Hover elements in the Elements panel. The matching part of the page highlights, so you can see

which tag each visual cell really is.

**Deque's extra points (from the checkpoint page):**

- **Layout tables** (tables used only for positioning) must *not* have `<th>` , `<caption>` or `summary` and should have `role="presentation"` . Using tables for layout is not itself a failure.

- **Every data table needs headers**: column headers, row headers or both. Empty header cells over a row-header column are fine.

- **Complex tables** (multi-level headers) need `id` + `headers` attributes on cells.

**Faster ways (general):** NVDA: press `T` to jump to the next table, then `Ctrl + Alt +` `arrows` to move cell by cell. It announces headers if the markup is right. VoiceOver: `VO + Cmd + T` . Or use the **ANDI "tables" module**, which colours header/data cells and shows their associations.

**Bug example:** *"\[Interviews list\] Interview table is built from* `div` *s without table or* *grid roles; screen readers cannot announce row/column headers – WCAG 1.3.1* *(A)".*

**1.3.1.c Programmatic Labels** `[13:26]`

> 💡 ⚠ **Note:** Sathwika said this checkpoint "is deprecated, so we don't need
>
> to check it". To be precise, in Deque's current checklist it is marked deprecated because its content moved elsewhere (form labels are now tested under 4.1.2 Name, Role, Value, 2.5.3 and 3.3.2 Labels or Instructions). **WCAG itself still requires** that a visible form label is programmatically associated with its field (e.g. `<label for="email">` or `aria-labelledby` ). So you still test labels, just under those other checkpoints.

**1.3.1.d Group Related Form Elements** `[13:38]`

> 💡 *For a group of related controls where the individual labels for each*
>
> *control do not provide a sufficient description, fieldset and legend (or* *ARIA) must be used to describe the relationship.*

Demo on **Settings** → **Team Management** → **User Roles** → **Company Share** **Permissions** (she had to log in with an admin account to see it):

![Permission radio buttons grouped by resource](assets/session-07/s07-p19-img01.png)

> **AI image explanation (PDF page 19):** The User Roles page groups No Access, View Access, and Edit Access radio choices under resource descriptions. The example concerns whether each group’s shared purpose and individual choices are announced clearly.

Each row is a radio group. The options "No Access / View Access / Edit Access" mean nothing

alone; the row label "Share tests access across teams" is the group label.

- Each row has three radio buttons: **No Access**, **View Access**, **Edit Access**. Alone, "View Access, radio button" is ambiguous: view access to *what*?

- The row text (**"Share tests access across teams"**) is the **group label**. A screen reader must announce it when focus enters the group.

- On this page Sathwika judged the checkpoint **passed**, because the group label is clearly conveyed. If you're unsure, inspect and look for `<fieldset>` + `<legend>` , or `role="radiogroup"` / `role="group"` with `aria-labelledby` / `aria-label` .

> 💡 ⚠ **Note:** in the video `fieldset` and `legend` were called "attributes, similar
>
> to aria-label". They are actually **HTML elements**: `<fieldset>` wraps the group, `<legend>` is its first child and holds the caption. The ARIA alternative is `role="radiogroup"` (or `role="group"` ) plus `aria-labelledby="id-of-` `row-label"` . The real test is to tab into the group with NVDA: you should hear something like *"Share tests access across teams, grouping, No*

> *Access, radio button, checked, 1 of 3"*. If you only hear "No Access, radio button", it fails.

Correct code:

```
<fieldset>
  <legend>Share tests access across teams</legend>
  <label><input type="radio" name="tests" value="none" checke
d> No Access</label>
  <label><input type="radio" name="tests" value="view"> View
Access</label>
  <label><input type="radio" name="tests" value="edit"> Edit
Access</label>
</fieldset>
```

Where grouping is usually required: radio button groups, related checkboxes ("Notify me by: Email / SMS"), multi-part fields (date as Day/Month/Year, phone as code + number), repeated address blocks ("Shipping address" vs "Billing address").

**1.3.1.e Headings** `[16:35]`

Text that **functions as a heading** must be coded as one. On the User Roles page, **"User Roles"** heads the whole page, so inspect it and confirm an `<h1>` – `<h6>` tag, **or** `role="heading"` with `aria-level` .

![Inspecting the User Roles heading](assets/session-07/s07-p21-img01.png)

> **AI image explanation (PDF page 21):** The page’s User Roles heading is highlighted, with an h1 element selected in DevTools. The visible heading is being compared with its semantic HTML representation.

Inspecting "User Roles": the Elements panel shows whether it is a real `h` tag or just a styled `div` .

Key points from the session:

- QA checks **that** an `h` tag (or `role="heading"` ) is used. Which **level** (h1 vs h2) is chosen by the product/design team.

- `<div role="heading" aria-level="2">` is an acceptable alternative.

> 💡 ⚠ **Note (senior-tester view):** heading *levels* still matter for accessibility.
>
> Deque's own "Things to think about" asks that levels reflect the page outline, and skipping levels or several h1s are flagged as best-practice issues. If levels look clearly wrong (e.g. a section heading is h5 under an h1 with nothing between), raise it as a best-practice/low-severity item and let product decide. Also check the opposite failure: text styled as a heading that is **not** a heading (fail), and a `<h3>` used just to make text big when it isn't a heading (also a 1.3.1 fail). Fast check: NVDA `Insert + F7` → Headings, or the **HeadingsMap** extension, or the **Accessibility Insights for Web** → **Headings**

> visualisation (see 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>)).

**1.3.1.f Lists** `[18:28]`

Things that look like a list (bullets, numbered steps, a row of tags, a set of cards, a nav menu) must be coded as one:

| List type | Container | Items |
| --- | --- | --- |
| Unordered (bullets, order doesn't matter) | `<ul>` | `<li>` |
| Ordered (steps, ranking) | `<ol>` | `<li>` |
| Description (term + definition pairs) | `<dl>` | `<dt>` • `<dd>` |
| ARIA alternative | `role="list"` | `role="listitem"` |

Why: a screen reader announces *"list, 5 items"*, so users know how much is coming and can skip it (NVDA `L` jumps between lists). Deque's page also reminds you: a list with only one item is fine. A single sentence with commas is not a list. A `<ul>` must contain only `<li>` children (axe catches that automatically).

### 3.8 SC 1.3.2 Meaningful Sequence (Reading Order) (Level A)

`[19:23]`

![Reading Order checkpoint](assets/session-07/s07-p23-img01.png)

> **AI image explanation (PDF page 23):** The guidance calls for a logical reading and navigation order determined by the code. It describes comparing the page with CSS on and off and using a screen reader when dynamic content requires it.

Deque's method: steps 1–2 (turning CSS off) are only enough for simple static pages. If the page

has any dynamic content (menus, dialogs, tabs), go straight to a screen reader.

The order the screen reader reads (which is the **DOM order**) must be **logical and** **intuitive**. Sathwika's advice: you can check without a screen reader, but there are so many exceptions that it's better to **always test reading order with a screen** **reader**.

- Expected on the Interviews list: header → filters → "Create Interview" → table rows → pagination. It must not jump from "Create Interview" straight to pagination, skipping the table.

- **Failure example from the video:** reading "Archived Tests" and then jumping directly to the **Export** button, skipping content in between.

> 💡 ⚠ **Note:** the video described the expected order as "top to bottom and
>
> left to right". That's a good default for English pages, but the SC is about whether the **meaning** is kept, not strict geometry. A sidebar read after the main content can be fine. Content read in an order that changes the

> meaning is a fail (e.g. a price read after the next product's name, or a dialog's content read at the very end of the page). Also, **focus order** (Tab key) is tested separately under **2.4.3 Focus Order**. Don't mix them in the bug report.

**How to test:**

1. Turn on NVDA ( `Ctrl + Alt + N` ) or VoiceOver ( `Cmd + F5` ).

2. From the top of the page, read everything with **Down arrow** (NVDA browse mode) or `VO + Right arrow` .

3. Compare against the visual layout. Note anything read out of place, skipped, or duplicated.

4. Optional quick check (static pages): disable CSS (e.g. Web Developer extension → CSS → Disable All Styles) and see whether the plain document still makes sense.

**Bug example:** *"\[Tests list\] Screen reader reads 'Archived Tests' then jumps to* *'Export', skipping the filter controls; DOM order does not match visual order –* *WCAG 1.3.2 (A)".*

### 3.9 SC 1.3.3 Sensory Characteristics (Level A) \[21:06\]

Deque splits this into **1.3.3.a Visual Cues** and **1.3.3.b Sound Cues**.

![Visual Cues checkpoint](assets/session-07/s07-p25-img01.png)

> **AI image explanation (PDF page 25):** The checkpoint explains that instructions should not depend only on shape, colour, size, visual location, or orientation. It asks testers to look for an additional non-visual way to identify the referenced content or control.

The rule: instructions must not rely only on shape, colour, size, visual location, orientation or

sound.

**Visual cues:** instructions for understanding or operating content must not depend *only* on shape, colour, size, visual location or orientation. This helps blind users, low-vision users and colour-blind users.

Sathwika showed **two real issues Deque logged on HackerRank** (from the axe Auditor *Issues* list, issue title **"Instructions rely on ability to see"**):

![Report of instructions relying on a visual icon](assets/session-07/s07-p26-img01.png)

> **AI image explanation (PDF page 26):** An audit screenshot highlights an instruction in the interview Messages panel about joining a video room. The issue explains that users must be able to identify the action without depending only on seeing the referenced icon.

Failure 1: "Click on this icon to join the video room". The user has to recognise the camera icon

by its shape. A blind user hears no description of which icon.

![Problem instructions depending on colour and position](assets/session-07/s07-p27-img01.png)

> **AI image explanation (PDF page 27):** A reported coding-question example highlights a diagram and wording that identifies a person through green colour and position in a queue. It illustrates instructions whose meaning can be lost when visual cues are unavailable.

Failure 2: the question text says some information "is in green". Colour-blind and blind users

can't tell which cells are meant.

**Fixes:** name the control in text ("select the **Join video call** button"), refer to things by their label rather than "the round icon" or "the box on the right", and for the coding question describe the highlighted values in words ("the values in the last row, marked ✓ in green").

> 💡 💡 **Tip:** 1.3.3 is about **instructions**. If colour alone is used to *convey*
>
> *information* (e.g. a red outline is the only sign of an error, a green dot is the only sign of "online"), log it under **1.4.1 Use of Color (A)** instead. The "green" example sits on the line between the two: it's an instruction that depends on colour, so 1.3.3 is correct, and 1.4.1 can be added.

**Sound cues (1.3.3.b)** `[23:56]` **:** the same rule for hearing. Instructions such as "when you hear the beep, start speaking" must also have a text or visual equivalent. This helps deaf and hard-of-hearing users.

**How to test:** read every instruction text (help text, empty states, onboarding tours, question statements, tooltips, error messages). Flag any that use only *"click the* *green/red/round/square/left/right/above/below/big"* or *"when you hear…"* with no textual identifier.

> 💡 ⚠ **Note:** "above" and "below" in a document are generally fine when
>
> the content really is in that order in the reading sequence ("see the table below"). Deque's note says the same.

### 3.10 SC 1.3.4 Orientation (Level AA) \[24:33\]

![Device Orientation checkpoint](assets/session-07/s07-p28-img01.png)

> **AI image explanation (PDF page 28):** The guidance says content should not be locked to portrait or landscape unless a specific orientation is essential. Its desktop simulation steps use Chrome’s device toolbar and rotation control.

Deque's exact procedure. Testing on a real phone is not reliable because phones differ in

resolution.

Content must **not be locked** to portrait or landscape unless a specific orientation is essential (e.g. a piano app, a bank cheque scan, a VR view).

Sathwika's point: don't test this on random mobiles, because resolutions vary. Use **Deque's desktop method** in Chrome:

1. Set browser zoom to **100%** ( `Ctrl/Cmd + 0` ).

2. Open DevTools ( `F12` / `Cmd + Option + I` ).

3. Click **Toggle device toolbar** ( `Ctrl/Cmd + Shift + M` ).

4. In the **Dimensions** drop-down choose **Responsive**.

5. Type **1366** × **768** (landscape). The zoom % in the toolbar may change automatically (she saw 29%). That's fine.

6. Click the **Rotate** icon to switch to **768 × 1366** (portrait).

7. Check: all content and functionality that was available before is **still available**, the UI doesn't break, every element is still **interactive**, and nothing tells you to "rotate your device".

![Landscape viewport dimensions in Chrome](assets/session-07/s07-p29-img01.png)

> **AI image explanation (PDF page 29):** The device toolbar shows a 1366 × 768 responsive viewport containing the Tests page. This establishes one orientation and size for comparing content and functionality after rotation.

Responsive mode with the dimensions typed in. The page preview shrinks to fit.

![Changing responsive viewport dimensions](assets/session-07/s07-p30-img01.png)

> **AI image explanation (PDF page 30):** The device toolbar’s height field is being edited above the Tests page, with DevTools docked below. It shows the practical viewport controls used during the orientation and resizing demonstration.

Rotate the viewport and confirm nothing disappears or locks.

> 💡 ⚠ **Note:** DevTools emulation shows layout problems, but an app that
>
> *locks* orientation through the Screen Orientation API or a native manifest will only show that on a real device. For a mobile app or PWA, also rotate a real phone with auto-rotate on. And remember that **1.4.10 Reflow (320** **px wide)** is a different test, covered in an earlier session.

**Bug example:** *"\[Tests page\] In portrait (768×1366) the 'Create Test' button is* *hidden off-screen and cannot be reached – WCAG 1.3.4 (AA)".*

### 3.11 SC 1.3.5 Identify Input Purpose (Level AA) \[26:23\]

![Identify Input Purpose checkpoint](assets/session-07/s07-p31-img01.png)

> **AI image explanation (PDF page 31):** The guidance concerns common fields collecting personal information and their programmatically defined purposes. The testing steps refer to checking appropriate autocomplete values for applicable inputs.

The Deque methodology mentions the autocomplete attribute and the list of 53 input purposes

in WCAG section 7.

Sathwika explained this as "using the right input component for the right scenario" (e.g. a password field that masks characters), and said it is owned by the **HRDS** **(HackerRank Design System) team**. The QA team doesn't test it, and Deque didn't test it either in this engagement.

> 💡 ⚠ **Note: what 1.3.5 really requires.** The SC is narrower and more
>
> concrete than that: every form field that collects information **about the** **user themself** must declare its purpose in code using the HTML `autocomplete` attribute, with one of the **53 values** listed in WCAG §7 "Input Purposes for User Interface Components" (e.g. `name` , `given-name` , `email` , `tel` , `organization` , `street-address` , `postal-code` , `bday` , `username` , `new-password` , `current-password` , `one-time-code` ). This lets browsers autofill, and lets assistive tools show familiar icons. It helps people with cognitive, memory and motor disabilities. Choosing `type="password"` for masking is good practice, but that is not what 1.3.5 tests.

> It is easy to test even if HRDS owns the fix: on the **login, sign-up and** **profile pages**, inspect each personal-data field and check for a correct `autocomplete` value. Fields about *other* people (e.g. "candidate email" when an interviewer invites someone) are **not** in scope.

```
<!-- Pass -->
<input id="email" type="email" autocomplete="email">
<input id="pwd" type="password" autocomplete="current-passwor
d">
<!-- Fail: personal field without (or with wrong) autocomplet
e -->
<input id="fname" type="text" autocomplete="off">
```

**Bug example:** *"\[Profile settings\] First name / Last name / Phone fields have no* *autocomplete attribute – WCAG 1.3.5 (AA)". Fix:* `autocomplete="given-name"` *,* `"family-` `name"` *,* `"tel"` *.*

### 3.12 Wrap-up and Q&A \[27:47\]

- All checklist sections are now covered. Recordings are in the shared drive, named in order, and are shared on the team's Slack channel.

- **Vinuthana** asked whether **Resize text and Reflow** were covered. Answer: yes, in an earlier session (1.4.4 / 1.4.10).

## 4. Tools shown in this session

Full install steps are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). Short version for this session:

### 4.1 Deque axe Auditor (web app)

- **What it is:** Deque's paid web app for *manual* audits. Each checkpoint has an Overview, Testing Methodology, Required Senses and links. Issues are logged against checkpoints with a screenshot, selector, source code and description.

- **In the video** 🎥**:** every checkpoint page shown (2.5.1.a → 1.3.5.a), with the left "Checkpoint Tests" tree and "Previous/Next checkpoint" links. The *Issues* view was opened for 1.3.3.a to show Deque's logged issues ("Instructions rely on ability to see", status Open/Closed, impact Moderate, screenshots).

- **Access:** no install. It's an internal licensed tool (team URL `axeauditor.dequecloud.com` ); ask your lead for access. Public substitute: Deque University's free rule pages ( `dequeuniversity.com/rules/axe/` ) and the W3C "Understanding" documents.

### 4.2 Chrome DevTools: Elements panel (Inspect)

- **In the video** 🎥**:** right-click → **Inspect** on the Interviews table, the "User Roles" heading and the radio groups. She hovered nodes to see which tag each visual element really is.

- **How (general):** Chrome menu ⋮ → More tools → Developer tools, or `F12` (Windows) / `Cmd + Option + I` (Mac). Use the arrow-in-box icon ( `Ctrl/Cmd + Shift` `+ C` ) to pick an element on the page. The **Accessibility** pane (Elements → right sidebar → Accessibility) shows the computed **Name** and **Role**, which is handy for 2.5.3 and 1.3.1.

### 4.3 Chrome DevTools: Device toolbar (responsive mode)

- **In the video** 🎥**:** Toggle device toolbar → Dimensions: Responsive → 1366 × 768 → Rotate.

- **How:** in DevTools press `Ctrl/Cmd + Shift + M` or click the phone/tablet icon at the top left of DevTools.

### 4.4 HackerRank Whiteboard (product under test)

- **In the video** 🎥**:** Interviews → create interview → Whiteboard → Rectangle tool, to demonstrate down/up events and Delete-to-undo.

### 4.5 Google Sheets checklist (team process)

- **In the video** 🎥**:** "79 - Accessibility Checklist Sample Report", with tabs *A11y* *Checklist*, *Issues Reported* and *Open Issues at SignOff*.

### 4.6 Mentioned (from previous sessions)

- **Screen reader (NVDA / VoiceOver):** for reading order (1.3.2) and label in name (2.5.3). See the 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) §2. *(General* *recommendation, not demonstrated today.)*

- **ANDI** (focusable elements, tables, structures modules) and **HeadingsMap** / **Accessibility Insights** (headings). *(General recommendation.)*

## 5. How to test it yourself – step-by-step checklist

**Pointer Accessible (2.5)**

List all swipe, pinch, draw or drag interactions. Each must have a single- click/tap alternative (2.5.1 A) and drags must have a non-drag alternative (2.5.7 AA, WCAG 2.2).

Press-and-hold on every custom control: nothing should fire until release. Drag off and release: nothing should happen. Otherwise there must be undo/abort (2.5.2 A).

For each control with visible text, the accessible name (DevTools Accessibility pane / ANDI) contains that text, ideally at the start (2.5.3 A).

Any shake/tilt/camera-gesture feature has a button alternative and can be turned off (2.5.4 A).

Targets are at least 24 × 24 CSS px or well spaced (2.5.8 AA, WCAG 2.2).

**Adaptable (1.3)**

Read through Deque's 1.3.1.a Semantics failure list and check each relevant item (deleted/inserted text, landmarks, presentation roles, visual-only relationships).

Every visual table → `<table>/<tr>/<th>/<td>` (or complete ARIA table/grid roles). Headers exist and are associated (1.3.1).

Every related radio/checkbox group whose options are ambiguous alone → `<fieldset>` + `<legend>` or `role="radiogroup"` +label. Verify with NVDA when tabbing in (1.3.1).

Every visual heading → `<h1>` – `<h6>` or `role="heading"` + `aria-level` ; no fake headings; levels sensible (1.3.1).

Every visual list → `<ul>/<ol>/<dl>` with correct children (1.3.1).

Read the whole page with a screen reader: order keeps meaning, nothing skipped (1.3.2).

No instruction relies only on shape, colour, size, location, orientation or sound (1.3.3).

DevTools Responsive 1366×768 → rotate to 768×1366: everything still visible and usable (1.3.4).

Personal-data fields (name, email, phone, address, username, password) have the correct `autocomplete` value (1.3.5).

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Whiteboard shape<br>move/draw requires<br>path gesture, no<br>alternative | 2.5.1 (A) / 2.5.7<br>(AA) | High (third-<br>party, tracked) | `[Whiteboard] Moving shapes`<br>`requires path-based drag;`<br>`no single-pointer`<br>`alternative` |
| Custom menu item<br>activates on<br>mousedown, no undo | 2.5.2 (A) | Medium | `[Nav menu] Menu items`<br>`trigger on pointer down;`<br>`action cannot be aborted` |
| Visible label not in<br>accessible name | 2.5.3 (A) | Medium | `[Interviews list] 'Created`<br>`in' filter accessible name`<br>`is 'Date picker'; visible`<br>`label missing` |
| Shake-to-undo with<br>no button / can't<br>disable | 2.5.4 (A) | Medium | `[Mobile web] Shake gesture`<br>`clears answer; no UI`<br>`control or setting to`<br>`disable` |
| Table built with `div` s,<br>no table/grid roles | 1.3.1 (A) | High | `[Tests list] Data table`<br>`lacks table semantics;`<br>`headers not announced` |
| Radio group options<br>read without group<br>label | 1.3.1 (A) | Medium | `[User Roles] 'View Access'`<br>`radio buttons not grouped;`<br>`screen reader omits 'Share`<br>`tests access across teams'` |
| Visual heading coded<br>as styled `div` | 1.3.1 (A) | Medium | `[User Roles] Page title`<br>`'User Roles' is not marked`<br>`up as a heading` |
| Bulleted/card list<br>without list markup | 1.3.1 (A) | Low | `[Library] Question cards`<br>`are not marked up as a`<br>`list; item count not`<br>`announced` |
| Screen reader order<br>skips or jumps | 1.3.2 (A) | Medium | `[Tests list] Reading order`<br>`jumps from 'Archived`<br>`Tests' to 'Export',`<br>`skipping filters` |
| "Click this icon" /<br>"information in green" | 1.3.3 (A) | Medium | `[Interview] Instruction`<br>`'click this icon to join`<br>`the video room' relies on`<br>`shape only` |
| Content hidden or<br>locked in portrait | 1.3.4 (AA) | Medium | `[Tests] 'Create Test'`<br>`button not reachable at`<br>`768×1366 portrait` |
| Personal fields<br>missing<br>`autocomplete` | 1.3.5 (AA) | Low | `[Sign-up] Email and name`<br>`fields lack autocomplete`<br>`attributes` |

**Each bug should include:** page URL, steps to reproduce, **Actual** vs **Expected**, WCAG SC + level, who is affected ("screen-reader users don't hear which permission the radio button controls"), screenshot/recording or DOM snippet, and a suggested fix (e.g. the `<fieldset>` code above). Full template in 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>).

## 7. Interview / revision questions

1. **What is the difference between a path-based and a multipoint gesture?** Path-based: the route between start and end matters (swipe, freehand draw). Multipoint: two or more fingers at once (pinch). SC 2.5.1 needs a single-pointer alternative for both.

2. **Is drag-and-drop covered by 2.5.1?** No. Only start and end points matter, so it isn't path-based. It's covered by **2.5.7 Dragging Movements (AA, WCAG 2.2)**.

3. **Name the ways to pass 2.5.2 Pointer Cancellation.** No down-event; abort or undo; up reversal; or the down-event is essential.

4. **Why does the HackerRank whiteboard pass 2.5.2 but fail 2.5.1?** Shapes are committed on mouse-up and Delete undoes them (pass 2.5.2). Its drawing and manipulation still depend on path/multi-point gestures with no alternative (fail 2.5.1 / 2.5.7).

5. **Who benefits most from 2.5.3 Label in Name?** Speech-input users (Dragon, Voice Control), who say the visible label to activate a control.

6. **How do you test that a data table is semantic?** Inspect it for `table/tr/th/td` (or ARIA table/grid roles), check headers exist, and navigate with NVDA table commands ( `T` , `Ctrl+Alt+arrows` ) to confirm headers are announced.

7. **When are** `<fieldset>` **and** `<legend>` **required?** When related controls' individual labels aren't enough alone, e.g. a set of "No/View/Edit Access" radios. The legend gives the group's question.

8. **Is** `<div role="heading" aria-level="2">` **acceptable?** Yes, it is programmatically a heading. A native `<h2>` is still preferred.

9. **How does Deque test 1.3.4 Orientation on desktop?** Zoom 100%, DevTools device toolbar, Responsive 1366×768, rotate to 768×1366, confirm all content and functionality remain.

10. **What does 1.3.5 Identify Input Purpose actually require?** Fields collecting

the user's own personal data must carry the correct HTML `autocomplete` token from WCAG's list of 53 input purposes.

## 8. 🧪 Hands-on task

**Objective:** practise the 1.3 Adaptable and 2.5 Pointer checks on real pages, and write bugs in the team format.

**Sites (all verified working):**

- A: W3C BAD demo (inaccessible) [https://www.w3.org/WAI/demos/bad/before/home.html](<https://www.w3.org/WAI/demos/bad/before/home.html>), with the fixed version [https://www.w3.org/WAI/demos/bad/after/home.html](<https://www.w3.org/WAI/demos/bad/after/home.html>) for comparison

- B: Deque Mars Commuter demo [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>)

- C: APG Combobox example (good reference implementation) [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>)

- D: A real public site: [https://www.flipkart.com/](<https://www.flipkart.com/>) (product listing page and the login form)

**Tools:** Chrome DevTools (Elements, Accessibility pane, Device toolbar), NVDA or VoiceOver, ANDI (optional), HeadingsMap (optional). Install via 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>).

**Steps**

1. **Tables (1.3.1.b):** on BAD *before* → "Tickets" page (and/or the Mars site's tables), inspect the table. Are `<th>` and `scope` used? Navigate with NVDA `T` + `Ctrl+Alt+Arrow` . Compare with the *after* version.

2. **Headings (1.3.1.e):** on BAD *before* → Home, open the NVDA Elements List ( `Insert + F7` → Headings) or HeadingsMap. Find text that looks like a heading but isn't one. Compare with *after*.

3. **Lists (1.3.1.f):** on Flipkart's product listing, are product cards/filters marked up as lists? Inspect.

4. **Groups (1.3.1.d):** on the Mars demo booking form, find radio/checkbox groups. Tab into them with NVDA. Is the group label announced?

5. **Reading order (1.3.2):** on the Mars home page, read top to bottom with the screen reader. Note any place the order loses meaning.

6. **Visual cues (1.3.3):** scan the instructions on BAD *before* and Mars for "click the … icon/green/right" phrasing.

7. **Orientation (1.3.4):** Flipkart home in DevTools Responsive 1366×768 → rotate. Anything missing?

8. **Input purpose (1.3.5):** Flipkart login/sign-up and Mars forms: inspect name/email/phone fields for `autocomplete` .

9. **Label in name (2.5.3):** on the APG combobox page and on Flipkart's search, compare visible label vs computed accessible name (DevTools Accessibility pane).

10. **Pointer (2.5.1/2.5.2/2.5.7):** on Flipkart's home carousel, can you change

slides without swiping or dragging? Press-and-hold the arrow and drag off. Does it still fire?

**What to look for / hints:** BAD *before* has fake headings, layout tables mixed with data tables without proper headers, and missing labels. The *after* version fixes them, so you can compare the DOM. The Mars demo has unlabelled groups and reading-order surprises. Many large e-commerce sites miss `autocomplete` on some personal fields and have carousels that rely on swipe on mobile (with arrows on desktop).

**Deliverable:** a table with ≥ 8 findings: `Page | Element | WCAG SC + level | Actual |` `Expected | Severity | Bug title` . Write 2 of them as full bug reports (steps, actual/expected, impact, fix with code).

**Time:** 2–3 hours.

**You are done when…** you have at least one finding (or a justified *Pass/N/A*) for **each** of 1.3.1 (tables, headings, lists, groups), 1.3.2, 1.3.3, 1.3.4, 1.3.5, 2.5.1, 2.5.2 and 2.5.3, each with a code snippet or screenshot as evidence, and you can explain to a colleague why the BAD *after* table passes and the *before* one fails.

## 9. Key takeaways

- **2.5.1:** gestures are allowed, but there must always be a **single-click/tap** **alternative**. Under WCAG 2.2 the same idea applies to **dragging (2.5.7)**.

- **2.5.2:** actions should fire on **release (up event)**, or be abortable/undoable. That is why the whiteboard passes.

- **2.5.3:** the **visible label must be in the accessible name**, for speech-input users.

- **1.3.1:** what you *see* as a table, heading, list or group must be **real HTML** **semantics**. *Inspect* is your main tool; a screen reader confirms it.

- `<fieldset>` **/** `<legend>` (or `role="radiogroup"` + label) give ambiguous radio options their question.

- **1.3.2:** test reading order with a **screen reader**. Order must preserve meaning.

- **1.3.3:** never "click the round/green/right-hand thing" with no text. Name things by label.

- **1.3.4:** DevTools **Responsive 1366×768** → **rotate**. **1.3.5** is about `autocomplete` on personal-data fields.
