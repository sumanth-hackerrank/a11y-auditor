<!-- Converted from: Session 03 – Keyboard Accessibility (2 1), Focus O 409a50e0dca38136a11dff822c8a2059.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 03 – Keyboard Accessibility (2.1), Focus Order (2.4.3) & Focus Visible (2.4.7)

> 💡 🎯 **What you will learn:**
>
> - Which keys keyboard and screen-reader users rely on (Tab, Shift+Tab, Enter, Space, arrows, Esc, Option/Alt+Tab in editors) and what each should do
>
> - The 12 keyboard rules the team checks on every page: operability, tooltips on focus, focus return, initial focus in modals, disabled elements, tables, auto-scroll, focus loss, dead ends
>
> - How to test **2.1.1 Keyboard**, **2.1.1.b Shortcut Keys**, **2.1.2 No Keyboard** **Trap**, **2.1.4 Character Key Shortcuts**
>
> - How to test **2.4.3 Focus Order** and **2.4.7 Focus Visible** during the same pass
>
> - Practical tips: starting keyboard navigation from the middle of a page, and testing drag-and-drop/whiteboard features

> 💡 🎥 Source: `A11ySession3.mp4` · Duration 39:30 · Presenter: Sathwika
>
> 📚 Related pages: 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) · 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) · ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>) (full keyboard & screen-reader shortcut tables) · Previous: 🎓 Session 02 – Distinguishable (WCAG 1.4): Colour, Contrast, Resize, Reflow, Text Spacing & Hover Content

## 1. Session summary

This session covers **guideline 2.1 Keyboard Accessible**, which the presenter calls the most important focus area: most issues in a real audit are keyboard or screen- reader issues. Using HackerRank's Interviews page, Templates, Tests and the live Interview pad, she first shows the **keys** used for keyboard navigation, then walks through a list of **rules** she had written down: every interactive component must work with the keyboard; content shown on hover must also show on keyboard focus; focus must **return to the trigger** when a dialog closes; **initial focus** goes to the first interactive element of a modal (or the selected option of a dropdown); **disabled** controls are skipped; tables may resume focus on any row, and hover- only controls (⋮ menus) must appear on focus; the page must **auto-scroll** to keep focus visible; focus must **never be lost** after an action; and there must be **no dead** **ends**. She then covers **Shortcut Keys** (custom shortcuts like the test-submit shortcut must not clash with browser/screen-reader keys), **No Keyboard Trap**, **Character Key Shortcuts** (single-letter shortcuts, checked with Shift+? on Gmail), and finally **Focus Order** and **Focus Visible**, which you test in the same keyboard pass. She also shows two practical tips: click near an element to start tabbing from there, and remember that mouse actions like **drag-and-drop and drawing** in the whiteboard must also have keyboard alternatives.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Keyboard**<br>**accessibility** | Everything you can do with a mouse can also<br>be done with a keyboard alone. | Opening the Calendar<br>Integrations pop-up<br>with Enter. |
| **Interactive**<br>**(focusable)**<br>**element** | Something you can act on: link, button, input,<br>checkbox, dropdown, tab, menu item. | "Settings" link – yes;<br>"Profile" heading text –<br>no. |
| **Keyboard focus** | The element that will receive your key<br>presses. | The search box after<br>you Tab into it. |
| **Focus indicator**<br>**(focus ring)** | The visible outline that shows where focus<br>is. | Blue outline around<br>"Create Interview". |
| **Tab order / focus**<br>**order** | The sequence in which Tab moves through<br>elements. | Show → Search →<br>Created in → Filter →<br>Create Interview. |
| **Modal (dialog)** | A window on top of the page; the rest of the<br>page is dimmed and inactive. | "Delete Interview"<br>confirmation, Settings<br>dialog. |
| **Trigger / parent**<br>**element** | The control that opened a pop-up/modal. | The ⚙ Settings icon<br>that opened Settings. |
| **Initial focus** | Where focus lands when a modal/menu<br>opens. | The ✕ close button of<br>"Add skill". |
| **Focus return** | Where focus goes when the modal/menu<br>closes – back to the trigger. | Back to the ⚙ icon. |
| **Focus loss** | Focus disappears (goes to `<body>` ) after an<br>action – user is lost. | After "End call", no<br>element has focus. |
| **Keyboard trap** | Focus gets stuck in a component and no key<br>gets you out. | A rich-text editor that<br>swallows Tab and Esc. |
| **Dead end** | You can't move further with Tab – focus<br>stops instead of continuing/looping. | — |
| **Shortcut key /**<br>**access key** | A custom key combination defined by the<br>website. | `Cmd + Option +`<br>`Return` = Submit test. |
| **Character key**<br>**shortcut** | A shortcut that uses a **single**<br>letter/number/punctuation key, no modifier. | Pressing `e` to archive<br>in Gmail. |
| **Modifier key** | Ctrl, Alt/Option, Shift, Cmd/Windows. | Ctrl+S. |
| **Roving / arrow-**<br>**key navigation** | Inside composite widgets (menus, radio<br>groups, listboxes, grids, date pickers),<br>arrows move between items while Tab leaves<br>the widget. | Up/Down in "Last 6<br>months" dropdown. |
| `tabindex` | HTML attribute that controls focusability: `0`<br>= in tab order, `-1` = focusable by script only,<br>positive numbers = force order (bad<br>practice). | `<span tabindex="0">`<br>to make tooltip text<br>focusable. |

## 3. In-depth notes

### 3.0 Why keyboard matters \[00:00 – 01:16\]

Keyboard users include blind screen-reader users (screen readers are driven entirely by the keyboard), people with motor disabilities (tremor, paralysis – they may use a keyboard, switch device, mouth-stick or voice control that emulates keys), and power users. The presenter's warning: when you audit a page, **most** **bugs will be keyboard and screen-reader bugs**, so this is the core skill.

Her written list of rules (shared in chat with the team) is the backbone of this page:

![Keyboard-testing notes shared in chat](assets/session-03/s03-p04-img01.png)

> **AI image explanation (PDF page 4):** The note lists Tab, Shift+Tab, Enter, Space, arrow keys, Option combinations, and Escape. It also summarises keyboard operation, hover content on focus, return of focus, and initial focus when overlays open.

The presenter's keyboard checklist: keys to use, then the rules. Section 3.2 below explains every

rule.

### 3.1 Keys and what they should do \[01:16 – 07:20\]

**Rule zero:** keyboard focus should land only on **interactive** elements. On Settings → Profile, the "Profile" heading text isn't focusable, but the "Settings" link is – Tab skipped the text and went to the next field. (Screen readers read text with their own reading keys; you don't Tab to text.)

| Key | Expected behaviour | Shown in video on |
| --- | --- | --- |
| **Tab** | Move focus to the **next** interactive<br>element | Interviews page<br>header → filters →<br>table |
| **Shift + Tab** | Move to the **previous** element (same<br>order, reversed) | Same page |
| **Enter** | Activate links and buttons; open<br>menus/dialogs; submit forms | Calendar Integrations<br>pop-up opens |
| **Space** | Activate buttons, toggle checkboxes,<br>open select/dropdowns; scroll page<br>if focus is on non-interactive content | Opening the pop-up,<br>then "Google<br>Calendar" |
| **↑ ↓** | Move between options in dropdowns,<br>listboxes, menus, radio groups | "Created in – Last 6<br>months" options |
| ← → | Move between dates in a date picker,<br>tabs, sliders, radio groups | "Custom Range"<br>calendar |
| **Option + Tab / Option +**<br>**Shift + Tab** (Mac; Alt on<br>Windows in many apps) | Move focus **out of / back from a**<br>**code or rich-text editor** where Tab<br>inserts a tab character | Templates → Add<br>skill rich-text editor |
| **Esc** | Close the modal / menu / tooltip **from**<br>**anywhere inside it** | Add skill modal |

![Date-range menu with a focused Custom Range option](assets/session-03/s03-p05-img01.png)

> **AI image explanation (PDF page 5):** The Created in dropdown is expanded and a blue outline appears around Custom Range. It illustrates visible keyboard focus within a menu rather than merely showing which date range is selected.

In the "Created in" dropdown, ↑/↓ move between options; Enter selects.

![Date-range menu with selection and focus outlines](assets/session-03/s03-p06-img01.png)

> **AI image explanation (PDF page 6):** The menu shows Last 6 months with a dark selected background and a blue outline. The example distinguishes a selected value from the visible indicator of keyboard focus.

Arrow-key navigation inside the dropdown – the highlighted option moves; Tab would leave the

dropdown.

![Date picker opened from a dropdown](assets/session-03/s03-p07-img01.png)

> **AI image explanation (PDF page 7):** A July 2024 calendar appears beside the expanded range menu, with a focus outline on the month control. This creates a nested interaction whose keyboard navigation and focus return need testing.

Inside the date picker, ← → (and ↑ ↓ for weeks) move between dates.

**Arrow keys vs Tab inside dropdowns:** the presenter says if options can be reached with **Tab instead of arrows**, it is **not a violation** – arrows are recommended as good practice.

> 💡 ⚠ **Note:** That's right for WCAG – 2.1.1 only requires that it's *operable* by
>
> keyboard. But for **ARIA widgets** ( `role="listbox"` , `menu` , `radiogroup` , `tablist` , `grid` ), users and screen readers *expect* the **WAI-ARIA Authoring** **Practices** keyboard model (arrows inside, Tab out). If a `role="listbox"` doesn't respond to arrows, screen-reader users may think it's broken. Log it as a **best-practice/usability** issue, and as a 4.1.2 issue if the role announced doesn't match the behaviour. Reference: [https://www.w3.org/WAI/ARIA/apg/patterns/](<https://www.w3.org/WAI/ARIA/apg/patterns/>)

**Editors and Option+Tab** `[05:22]` **:** in the Templates → "Add skill" modal, the **Skill** **Description & Grading Rubrics** field is a rich-text editor. Once you type inside,

Tab may insert indentation instead of moving on. Option+Tab (Mac) moves out of the editor; Option+Shift+Tab moves back.

![Add skill modal with rich-text editor](assets/session-03/s03-p08-img01.png)

> **AI image explanation (PDF page 8):** A centred Add skill dialog contains a skill selector, formatting toolbar, description editor, and action buttons over a darkened page. It demonstrates a modal with several interactive controls to traverse by keyboard.

Editors may legitimately capture Tab, but there must be a documented way out (Option/Alt+Tab,

Esc then Tab, or Ctrl+M in Monaco/VS Code-style editors).

> 💡 ⚠ **Note:** Option+Tab is HackerRank's behaviour, not a universal
>
> standard. Monaco/VS Code editors use **Ctrl+M** (Win) / **Ctrl+Shift+M** (Mac) to toggle "Tab moves focus". Whatever the key, the escape method must be **discoverable** (announced or documented) – otherwise it's a 2.1.2 keyboard-trap issue.

**Esc closes modals** `[06:08]` **:** in the Add skill modal, Esc must close it **no matter** **where focus is** – on ✕, in the dropdown, in the editor.

![Add skill dialog with focused close button](assets/session-03/s03-p09-img01.png)

> **AI image explanation (PDF page 9):** The modal’s close icon has a blue focus outline while the background remains dimmed. This illustrates checking the initial focus location and keeping keyboard focus inside a modal.

Initial focus lands on ✕ (the first interactive element), then Tab moves to "Choose skill". Pressing

Esc from either place should close the modal.

### 3.2 The keyboard rules (2.1.1 Keyboard – Level A) \[07:20 – 23:38]

**Rule 1 – Every interactive component must be keyboard operable** `[07:20]`

No exceptions for small parts: if a widget has a tiny arrow, close icon or "next" chevron, that part must work by keyboard too. Example: the third-party **Pendo** Resource Center widget – each arrow and option inside it must be reachable and operable.

![Resource Center non-modal panel](assets/session-03/s03-p10-img01.png)

> **AI image explanation (PDF page 10):** A Resource Center panel opens at the lower right with Product Updates and Contact Support links. The underlying interview list remains visible, providing a comparison with a modal that blocks background interaction.

Third-party widgets (Pendo, chat, whiteboard) are still part of your product – log their keyboard

bugs too.

**How to test:** unplug the mouse mentally. For each interactive element: can you reach it (Tab/arrows)? Activate it (Enter/Space)? Use every function (open, choose, close, submit)?

**Rule 2 – Hover-only content must also appear on keyboard focus** `[08:31]`

In the Interview pad **Chat**, the sender name/time text isn't interactive, but it has a **tooltip** on hover. Because of the tooltip, keyboard focus must be able to reach it (she used Shift+Tab to get there) so keyboard users can see the tooltip.

> 💡 💡 This is the keyboard half of **1.4.13** (Session 2) plus 2.1.1. The
>
> developer fix is `tabindex="0"` on the trigger plus showing the tooltip on `:focus` , *or* putting the tooltip info in visible text. Make sure screen readers also get it ( `aria-describedby` ).

**Rule 3 – Focus returns to the parent (trigger) element** `[09:57]`

In the Interview pad, the ⚙ **Settings** icon opens a Settings modal – the background is dimmed and only the modal is usable. When you close it, focus must go **back to the** ⚙ **icon**. If it lands on "Invite", the page top or anywhere else → violation.

![Interview Settings modal](assets/session-03/s03-p11-img01.png)

> **AI image explanation (PDF page 11):** A dark Settings dialog shows navigation categories and Light Mode/Dark Mode choices, with focus on its close control. It is another example for checking dialog focus containment and dismissal.

When this modal closes (✕ or Esc), focus must return to the ⚙ icon that opened it.

Same for **Calendar Integrations**: close with Esc → focus back on the "Calendar Integrations" link.

**Exception developers raise – hover-revealed** ⋮ **menus** `[11:08]` **:** each interview row shows a ⋮ **(three-dot) menu only on hover**. Developers sometimes say "it's hover-only, so focus goes to the previous element after closing". **That is still a** **violation** – focus must return to the ⋮ button.

> 💡 📘 WCAG mapping: focus return is tested under **2.4.3 Focus Order (A)** –
>
> after closing a dialog, the next Tab must continue logically from where

> the user was.

**Rule 4 – Initial focus in modals** `[12:07]`

- **Background dimmed (true modal):** initial focus goes to the **first interactive** **element inside the modal** – e.g. the ✕ close icon of the Settings dialog.

- **Delete Interview example:** the modal opened with focus on **Cancel**, skipping the ✕ that came first → logged as a violation by the team.

![Delete Interview confirmation with Cancel focused](assets/session-03/s03-p12-img01.png)

> **AI image explanation (PDF page 12):** A confirmation dialog offers Cancel and Delete while the page behind it is dimmed. The Cancel button has a visible focus outline, illustrating a safer initial focus choice for a destructive action.

Delete Interview dialog. The team rule: focus must start on the first interactive element.

> 💡 ⚠ **Note – industry guidance differs slightly:** WAI-ARIA APG's Dialog
>
> pattern says initial focus normally goes to the first focusable element, **but** for a **destructive confirmation** it recommends focusing the **least** **destructive action** (Cancel), and for long content it allows focusing the dialog heading. WCAG itself doesn't fix a single spot – it requires focus

> to move **into** the dialog and in a logical order (2.4.3). So "focus on Cancel" in a Delete dialog is acceptable per APG; follow your team rule but mention the APG view if a developer pushes back. What is *always* a failure: focus staying **behind** the modal on the page, or Tab escaping from a modal into the dimmed page.

- **Background not dimmed (inline expansion):** e.g. **"View more"** in Interview Details reveals extra fields; or opening the **question description** in the Interview pad. Here focus may **stay on the button** *or* move to the **first new** **element** – both are fine.

![Interview Details side dialog with title field focused](assets/session-03/s03-p13-img01.png)

> **AI image explanation (PDF page 13):** A right-hand panel overlays a dimmed interview list, and its Interview Title input is focused with selected text. The example is used to inspect focus placement and navigation in a side dialog.

"View more" reveals new fields without dimming the page – focus can stay on the button or

move to the first new field.

**Rule 5 – Disabled elements must not receive focus** `[14:54]`

On the Interviews list pagination, the disabled ← arrow is skipped. On the **Tests** page, a disabled → arrow *does* receive focus and nothing happens when

activated → logged as a violation.

> 💡 ⚠ **Note:** Native `disabled` controls are removed from the tab order
>
> automatically, which is what users expect. WCAG doesn't actually forbid focusing a disabled control – the real failure is when a focusable "disabled" control **doesn't announce that it's disabled** (missing `aria-` `disabled="true"` → 4.1.2 Name, Role, Value) or looks enabled. Some design systems deliberately keep `aria-disabled` buttons focusable so screen- reader users can discover them. So: log it under the team rule, and check what the screen reader says.

**Rule 6 – Tables** `[16:18]`

1. When you Tab back into a table, focus may land on **any** row/cell (e.g. back on row 4 instead of row 1) – acceptable for tables.

2. Controls that appear only on **hover** (⋮ on a row, the ⋮ next to "Untitled" tabs in the pad) must **become visible when the row/element has keyboard focus**. The "Untitled" tab ⋮ not appearing on focus = bug.

![Focused interview-list row](assets/session-03/s03-p15-img01.png)

> **AI image explanation (PDF page 15):** A blue outline surrounds an interview row across the table. This makes keyboard focus visible and illustrates checking the order in which rows and their actions are reached.

Keyboard focus on a table row: the row's ⋮ menu should appear as if hovered.

**Rule 7 – Auto-scroll** `[19:22]`

When you Tab to elements below the fold (pagination at the bottom), the page must **scroll automatically** so the focused element is visible. If focus is on something you can only see by scrolling manually → violation.

> 💡 📘 Mapping: 2.4.7 Focus Visible (AA) in WCAG 2.1. WCAG 2.2 adds
>
> **2.4.11 Focus Not Obscured (Minimum) (AA)** – the focused element mustn't be fully hidden by sticky headers, cookie banners or chat widgets.

**Rule 8 – Focus must not be lost or misplaced after an action** `[19:58]`

- Choosing **"All time"** in the filter reloads the table, but focus must stay on the dropdown – not jump to the page top.

- **Interview pad – "End call":** after ending the video call, the button disappears and **no element has focus** → violation. Focus should move to the **next or** **previous** logical element.

![Interview workspace with focused video-call panel](assets/session-03/s03-p16-img01.png)

> **AI image explanation (PDF page 16):** The Start Your Interview screen shows question-type tiles and a floating Video Call panel with a focus outline. It provides a keyboard-navigation example involving controls in a separate floating area.

The video-call panel. When "End call" removes the panel, focus must be moved deliberately, not

lost.

> 💡 💡 Check where focus is with DevTools Console: `document.activeElement` –
>
> if it returns `<body>` , focus was lost. Or enable Chrome DevTools → Rendering "Emulate a focused page" and watch in **Elements** with Live Expression `document.activeElement` .

**Rule 9 – No dead ends** `[21:39]`

After the last interactive element (the footer "Academy" link), Tab must continue – through the browser UI and **back to the start of the page** in a loop. It must not get stuck.

![Keyboard focus near interview-list footer](assets/session-03/s03-p17-img01.png)

> **AI image explanation (PDF page 17):** The page is scrolled to pagination and footer links, with Privacy policy highlighted. The screenshot illustrates continuing the tab sequence through content below the main table.

From the last footer link, Tab continues and focus comes back to the top of the page – no dead

end.

**Rule 10 – Pointer-only actions need keyboard alternatives** `[36:03]`

In the Interview **whiteboard** (third-party), drawing rectangles, straight lines, circles, dragging, dropping and resizing windows are mouse actions. These must be possible from the keyboard too. HackerRank has multiple open whiteboard issues.

> 💡 📘 Mapping: 2.1.1 Keyboard (A). WCAG 2.2 also adds **2.5.7 Dragging**
>
> **Movements (AA)** – any drag must have a single-pointer alternative (e.g. click/tap buttons). Freehand drawing is an exception under 2.1.1 ("path- dependent input"), but shapes/lines/moving objects are not.

**Rule 11 – Initial focus in dropdowns goes to the selected value** `[37:26]`

When the "Created in" dropdown opens, the selected value is "Last 6 months", so focus/highlight should start on **"Last 6 months"**, not on the first option "Last 7 days". (Modals: first interactive element; dropdowns/listboxes: the currently selected option.)

![Expanded date filter for keyboard navigation](assets/session-03/s03-p18-img01.png)

> **AI image explanation (PDF page 18):** The Created in menu is open with Last 6 months selected. It is used to test moving between options, activating a choice, and leaving the component with the keyboard.

Highlight starts on the currently selected option.

**How Deque presents 2.1.1** `[22:48]`

Deque's checkpoint is short: "Page functionalities must be available using the keyboard". The testing methodology says: test with the screen reader **off** and **also** **on**; use Tab/Shift+Tab, arrows, Enter/Space; check every interactive element can be focused and activated.

![Deque keyboard-navigation methodology](assets/session-03/s03-p19-img01.png)

> **AI image explanation (PDF page 19):** The Keyboard Navigation checkpoint says page functionality must be available through a keyboard and explicitly calls for checks with the screen reader both off and on. Instructions include Tab, Shift+Tab, arrow keys, Enter, and Space.

2.1.1.a Keyboard Navigation. Note "This checkpoint MUST be tested with the screen reader turned OFF and ALSO with the screen reader turned ON" – screen readers change how keys

behave.

The presenter adds her rules as a comment on this checklist row so everyone tests consistently.

**Tip – start tabbing from the middle of the page** `[34:12]` **:** you don't need to Tab from the top every time. **Click on empty space just before the element** (e.g. near pagination); the next Tab starts from there. (Browsers call this the "sequential focus navigation starting point".)

### 3.3 Shortcut Keys – 2.1.1.b \[23:38 – 25:59\]

The standard keys (Tab, Enter, arrows…) come from the browser. **Shortcut keys** are custom combos a site defines. HackerRank Tests have **Test shortcuts**, e.g. `Command + Option + Return` = **Submit Test**.

![Test shortcuts help dialog](assets/session-03/s03-p20-img01.png)

> **AI image explanation (PDF page 20):** A small Test shortcuts overlay lists Command+Option+Return for submitting a test and Shift+? for showing or hiding help. The example provides application shortcuts to compare with browser and assistive-technology commands.

HackerRank's Test shortcuts dialog. Every custom shortcut must avoid browser, OS and screen-

reader key combinations.

![Deque shortcut-key guidance](assets/session-03/s03-p21-img01.png)

> **AI image explanation (PDF page 21):** The Shortcut Keys checkpoint states that page-specific access keys must not conflict with browser or screen-reader shortcuts. Its methodology suggests locating accesskey attributes and verifying each assigned combination.

Deque 2.1.1.b methodology: locate each shortcut/accesskey, check it is unique and doesn't conflict with browser or screen reader shortcuts. Tools listed: ANDI bookmarklet and Web

Developer extension ("Display Access Keys").

**Rule:** page shortcuts and `accesskey` s **must not conflict** with browser and screen- reader shortcuts. Example: using **Shift+Tab** to submit would confuse users who expect it to move backwards.

**How to test:**

1. Find the shortcuts list (help dialog, docs; search the DOM for `accesskey` ; ANDI shows them).

2. Compare each with browser shortcuts (Ctrl/Cmd+L, T, W, F, P, R…), OS shortcuts, and screen-reader keys (NVDA uses **Insert/CapsLock** + keys and single letters in browse mode; JAWS similar; VoiceOver uses **Ctrl+Option**). Full lists: **90 Cheat Sheets**.

3. Try each with NVDA/VoiceOver running: does the shortcut still work, and does the screen reader still work?

> 💡 ⚠ **Note:** "Shortcut keys must not conflict" is a Deque checkpoint/best
>
> practice listed under 2.1.1 – WCAG has no separate SC for multi-key shortcut conflicts. Single-key shortcuts *are* a WCAG SC: 2.1.4 (below).

### 3.4 No Keyboard Trap – 2.1.2 (A) \[25:59 – 28:07\]

**Rule:** if you can move focus **into** a component with the keyboard, you must be able to move focus **out** with the keyboard (with standard keys, or with a method the user is told about).

Example: the **"Add to interview template"** modal used to trap focus (since fixed).

Important subtlety from the video: in the "My Interviews" dropdown, if ↓ didn't loop and stayed on "All Interviews", that alone **isn't a trap** – you must try **all** keys (Tab, Shift+Tab, arrows, Esc, Enter) before calling it a trap. It's a trap only if **no** combination gets you out.

> 💡 💡 Common real traps: embedded code editors/iframes, video players
>
> (Flash-era and some custom players), rich-text editors, date pickers, modals that cycle focus but have no close by Esc *and* no close button reachable, third-party chat widgets. ⚠ **Don't confuse:** a **modal dialog** *should* keep Tab cycling inside itself while open (that's correct "focus containment"), as long as Esc or a Close button lets you leave. That's not a trap.

### 3.5 Character Key Shortcuts – 2.1.4 (A) \[28:07 – 30:26\]

**What it is:** shortcuts triggered by a **single character key** (letter, number, punctuation, symbol) **without a modifier**. Speech-recognition users can trigger them accidentally – saying a word types letters, and each letter fires a command.

**Rule:** if a single-character shortcut exists, at least one is true: it can be **turned off**, **remapped** to include a modifier (Ctrl/Alt…), or it's **active only when that** **component has focus** (e.g. letters in a listbox jump to options).

**How it was tested:** ask developers whether any exist; press **Shift + ?** (or **Cmd + /** on Mac apps) to open a shortcut list if the site has one. HackerRank has none

(Shift+? does nothing). On Gmail, Shift+? shows the list:

![Gmail keyboard-shortcuts reference](assets/session-03/s03-p23-img01.png)

> **AI image explanation (PDF page 23):** Gmail displays a large keyboard-shortcuts overlay grouped by tasks such as composing, navigation, and formatting. It illustrates an application that documents its available key combinations.

Gmail's shortcut list (Shift + ?). Check for any shortcut that is a single letter without

Ctrl/Alt/Shift/Cmd.

![Deque single-character shortcut checkpoint](assets/session-03/s03-p24-img01.png)

> **AI image explanation (PDF page 24):** The Character Key Shortcuts guidance describes the alternatives of turning shortcuts off, remapping them, or enabling them only when the relevant component has focus. It also advises discovering and testing shortcuts rather than assuming they are consistent across pages.

Deque 2.1.4.a: the first step is literally "Ask the developer" – single-key shortcuts are hard to

discover by testing alone.

> 💡 ⚠ **Note – correcting the Gmail example:** the video concludes Gmail has
>
> no single-character shortcuts. Actually Gmail **does** ( `c` compose, `e` archive, `j` / `k` next/previous, `#` delete…), but they are **off by default** and the user can switch them on/off in **Settings** → **See all settings** → **Keyboard shortcuts on/off**. That **turn-off mechanism** is exactly why Gmail passes 2.1.4. The overlay shows combinations because some entries are modifier-based; read the list carefully.

**How to test yourself:** with focus on the page body (not in a text field), press a few letters ( `j` , `k` , `s` , `/` , `?` , `n` , `e` ), numbers and symbols. If anything happens (navigation, deletion, search opening), check for an off/remap setting.

### 3.6 Focus Order – 2.4.3 (A) \[30:26 – 33:11\]

Part of guideline 2.4 Navigable, but test it **during the keyboard pass**.

**Rule:** the order of focus must be **logical and intuitive**, matching the visual/reading order and preserving meaning. This especially helps people with cognitive disabilities and screen-magnifier users.

Examples:

- Interviews page: Show → Search → Created in → Filter icon → … is logical. Skipping "Filter" or jumping Show → Created in → Search would be an issue.

- Interview pad: after "End call", Tab should go into the next panel (video call controls), finish that group, then continue where it left off – not jump to an unrelated area.

![Deque focus-order methodology](assets/session-03/s03-p25-img01.png)

> **AI image explanation (PDF page 25):** The Focus Order checkpoint explains that navigation through links and form controls should be logical and intuitive. Its instructions cover tab order, in-page links, interactive components, and newly opened content.

Deque 2.4.3.a: start from the address bar, Tab through the whole page, and check in-page

interactions (menus, dialogs, dynamic content) keep a logical order.

**Common 2.4.3 failures:** positive `tabindex` values creating a strange order; CSS ( `flex-direction: row-reverse` , `order` , absolute positioning) making visual and DOM order differ; modals added at the end of the DOM without moving focus; focus not returning after a dialog closes (Rule 3); new content inserted far away from the trigger.

### 3.7 Focus Visible – 2.4.7 (AA) \[33:11 – 33:56\]

**Rule:** whenever an element has keyboard focus, there must be a **clearly visible** **indicator**. A common bug: you can operate a dropdown by keyboard but there's **no focus ring** on it.

The indicator must also have enough **contrast** – 3:1 against adjacent colours (1.4.11, Session 2).

![Deque visible-focus checkpoint](assets/session-03/s03-p26-img01.png)

> **AI image explanation (PDF page 26):** The Focus Visible checkpoint says it must be visually apparent which element currently has keyboard focus. Its examples include borders, outlines, changed backgrounds, and other perceivable focus indicators.

Deque 2.4.7.a: navigate with Tab and verify every element shows a visible focus indicator

(outline, underline, background change, etc.).

> 💡 💡 Typical causes: `outline: none` / `outline: 0` in CSS without a
>
> replacement; focus styles only on `:hover` ; focus ring hidden behind other elements ( `overflow: hidden` ); ring colour too close to the background. Check `:focus-visible` with DevTools `:hov` (Session 2).

### 3.8 Wrap-up \[34:12 – 39:30\]

Practice time: try all keys yourself; the list of keys was shared in chat. She will add all rules as comments to the checklist rows. Next session on Monday.

## 4. Tools shown in this session

> 💡 🔧 Install steps for all tools are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>);
>
> keyboard shortcut tables are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

### 4.1 The keyboard itself – shown in video

No install. **macOS setup (general, required!):**

1. **System Settings** → **Keyboard** → **"Keyboard navigation"** → turn **on** (lets Tab reach all controls, not just text fields).

2. **Safari** → **Settings** → **Advanced** → **"Press Tab to highlight each item on a** **webpage"** → on (otherwise Safari's Tab skips links; or use **Option+Tab**).

3. Chrome and Firefox Tab to links by default.

**Windows:** works by default.

### 4.2 Deque axe Auditor checkpoints – shown in video

2.1.1.a Keyboard Navigation, 2.1.1.b Shortcut Keys, 2.1.2.a Keyboard Trap, 2.1.4.a Character Key Shortcuts, 2.4.3.a Focus Order, 2.4.7.a Focus Visible – opened from the "79 – Accessibility Checklist" sheet.

### 4.3 HackerRank Test shortcuts dialog – shown in video

In a candidate test, the shortcuts dialog (shown in the test UI) lists custom shortcuts such as `command + option + return` → Submit Test.

### 4.4 Gmail Shift+? overlay – shown in video (example of a shortcuts list).

### 4.5 Recommended by Deque, not demonstrated (general)

- **ANDI bookmarklet** (US Social Security Administration) – shows accesskeys and focusable elements; install steps in **80 Tools - Install & Usage Guide**.

- **Web Developer extension** → Information → Display Access Keys.

- **Chrome DevTools Console:** `document.activeElement` to find where focus is; Live Expression (eye icon) keeps it updated while you Tab.

- **Accessibility Insights for Web** → **"Tab stops"** visualiser (draws numbered circles and lines for the tab order): see the Tools page.

- **NVDA / VoiceOver** – 2.1.1 must also be tested with a screen reader on (next sessions).

## 5. How to test it yourself – step-by-step checklist

**Setup:** mouse aside; macOS Keyboard navigation on; DevTools Console with Live Expression `document.activeElement` .

**Full pass (per page):**

Click the address bar, press Tab. Does focus enter the page (skip link first, if any)?

Tab through **every** element to the end; Shift+Tab back. Note anything unreachable.

Is focus **always visible** (2.4.7) and does the page **auto-scroll** to it?

Is the **order logical** – matches visual reading order (2.4.3)?

Non-interactive text is **not** in the tab order (unless it has a tooltip).

Every link/button works with **Enter**; buttons also with **Space**; checkboxes with Space.

Dropdowns/menus/radios/tabs/date pickers: **arrows** move inside; **Esc** closes; Tab leaves.

Hover-only content (tooltips, row ⋮ menus) **appears on focus**.

**Disabled** controls are skipped (or announced as disabled).

After the last element, Tab continues/loops – **no dead end**.

**Every modal/pop-up:**

Opens with Enter/Space.

**Initial focus** inside it (first interactive element, per team rule).

Tab/Shift+Tab stay **inside** while open; background not reachable.

**Esc** closes from any element inside.

Focus **returns to the trigger** after closing (✕, Esc, Cancel, Save).

**Dynamic actions:**

After filtering, sorting, paging, deleting, saving, ending a call: focus is **not lost** ( `document.activeElement` ≠ `<body>` ) and sits somewhere logical.

Inline expansions ("View more"): focus stays on the button or moves to new content.

**Shortcuts & traps:**

List custom shortcuts; none conflict with browser/OS/screen-reader keys (2.1.1.b).

Press single letters/numbers/symbols on the page body; if something triggers, there's an off/remap option (2.1.4).

Every component you can enter, you can leave (2.1.2) – especially editors, iframes, players, widgets.

Drag-and-drop, drawing, resizing have keyboard alternatives.

**Then repeat key flows with a screen reader on** (covered in later sessions).

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Control not<br>reachable/operable by<br>keyboard | 2.1.1 (A) | Critical | `[A11y][2.1.1] Pendo`<br>`Resource Center "next"`<br>`arrow is not keyboard`<br>`operable` |
| Row ⋮ menu appears<br>only on mouse hover | 2.1.1 (A) | Critical | `[A11y][2.1.1] Interview`<br>`row kebab menu not`<br>`visible/reachable on`<br>`keyboard focus` |
| Tooltip only on mouse<br>hover | 2.1.1 / 1.4.13 | Serious | `[A11y][2.1.1] Chat message`<br>`timestamp tooltip not`<br>`available via keyboard` |
| Focus not returned to<br>trigger after closing<br>modal | 2.4.3 (A) | Serious | `[A11y][2.4.3] Focus moves`<br>`to page top instead of`<br>`Settings icon after`<br>`closing Settings dialog` |
| Focus stays behind<br>modal / Tab escapes<br>modal | 2.4.3 (A) | Critical | `[A11y][2.4.3] Tab moves`<br>`focus to dimmed background`<br>`while Add skill modal is`<br>`open` |
| Esc doesn't close<br>modal from a dropdown<br>inside | 2.1.1 (A) (team<br>rule) | Moderate | `[A11y][2.1.1] Esc does not`<br>`close Add skill modal when`<br>`focus is on Choose skill`<br>`dropdown` |
| Initial focus skips first<br>element | 2.4.3 (A) (team<br>rule) | Minor | `[A11y][2.4.3] Delete`<br>`Interview dialog opens`<br>`with focus on Cancel,`<br>`skipping Close button` |
| Disabled pagination<br>arrow focusable, no<br>state | 4.1.2 / team rule | Moderate | `[A11y][4.1.2] Disabled`<br>`"next page" arrow on Tests`<br>`list receives focus and is`<br>`not announced as disabled` |
| Focus lost after action | 2.4.3 (A) | Serious | `[A11y][2.4.3] Keyboard`<br>`focus lost after`<br>`activating End call in`<br>`Interview pad` |
| Focus jumps to top<br>after filter | 2.4.3 (A) | Serious | `[A11y][2.4.3] Selecting`<br>`"All time" in Created in`<br>`filter moves focus to page`<br>`top` |
| Focused element off-<br>screen, no auto-scroll /<br>hidden by sticky bar | 2.4.7 (AA) | Serious | `[A11y][2.4.7] Focused`<br>`pagination buttons hidden`<br>`below fold; page does not`<br>`scroll` |
| No visible focus ring | 2.4.7 (AA) | Serious | `[A11y][2.4.7] "My`<br>`Interviews" dropdown has`<br>`no visible focus indicator` |
| Illogical tab order | 2.4.3 (A) | Moderate | `[A11y][2.4.3] Tab order on`<br>`Interviews filters skips`<br>`the Filter icon and`<br>`returns to it later` |
| Keyboard trap in editor | 2.1.2 (A) | Critical | `[A11y][2.1.2] Focus cannot`<br>`leave Skill Description`<br>`editor with any key` |
| Custom shortcut<br>conflicts with screen<br>reader | 2.1.1 (Deque<br>2.1.1.b) | Serious | `[A11y][2.1.1.b] Test`<br>`shortcut`<br>`Ctrl+Option+Return`<br>`conflicts with VoiceOver`<br>`modifier` |
| Single-letter shortcut<br>can't be disabled | 2.1.4 (A) | Serious | `[A11y][2.1.4] Pressing "d"`<br>`deletes the selected item`<br>`and cannot be turned off`<br>`or remapped` |
| Whiteboard shapes<br>need mouse drag | 2.1.1 (A) | Serious | `[A11y][2.1.1] Whiteboard`<br>`rectangle/line tools`<br>`cannot be used with`<br>`keyboard` |
| Dropdown opens on<br>first option not selected<br>value | Best practice<br>(APG) | Minor | `[A11y] Created in dropdown`<br>`highlights first option`<br>`instead of current`<br>`selection "Last 6 months"` |

**Keyboard bug report template:**

```
Title: [A11y][2.4.3] Focus lost after <action> on <page>
Page / URL:
Checkpoint: 2.4.3.a Focus Order     SC: 2.4.3 Focus Order (A)
Environment: macOS 14, Chrome 129, keyboard only (screen read
er off)  [+ NVDA/VoiceOver result if tested]
Steps:
 1. Open the Interview pad and start a video call
 2. Press Tab until "End call" is focused
 3. Press Enter
Actual: Video panel closes; document.activeElement = <body>;
next Tab starts from top of page.
Expected: Focus moves to the next logical control (e.g. the
```

```
"Start video call" button).
Impact: Keyboard and screen-reader users lose their place.
Severity: Serious
Attachment: screen recording showing key presses (use a key-d
isplay tool such as KeyCastr / Carnac)
```

## 7. Interview / revision questions

1. **What does 2.1.1 require?** All functionality is operable through a keyboard interface, without timing requirements (except path-dependent input like freehand drawing).

2. **Tab vs arrow keys – when is each used?** Tab/Shift+Tab move between widgets; arrows move inside composite widgets (menus, listboxes, radio groups, tabs, grids, date pickers).

3. **Enter vs Space on a button vs a link?** Buttons: both Enter and Space. Links: Enter only. Checkboxes: Space.

4. **What is a keyboard trap, and is a modal that cycles focus a trap?** A trap is when focus can't leave a component by keyboard. A modal that keeps focus inside but closes with Esc/Close is correct, not a trap.

5. **Where should focus go when a modal closes?** Back to the element that opened it (or a logical next element if the trigger no longer exists).

6. **Where should initial focus go when a modal opens?** Inside the dialog – team rule: first interactive element; APG: first focusable, or the least destructive button for destructive confirmations, or the heading for long content.

7. **What is 2.1.4 and how do you pass it?** Single-character shortcuts must be able to be turned off, remapped with a modifier, or only active on focus.

8. **What's the difference between 2.4.3 and 2.4.7?** 2.4.3 = the *order* focus moves in is logical; 2.4.7 = the focused element is *visibly* indicated.

9. **How do you detect focus loss?** `document.activeElement` returns `<body>` / next Tab starts from the top.

10. **Name two macOS settings you need before keyboard testing.** System

Settings → Keyboard navigation ON; Safari "Press Tab to highlight each item".

## 8. 🧪 Hands-on task

**Objective:** Run a complete keyboard-only audit of a real flow, including modals and dynamic content, and log the bugs with SC numbers.

**Sites:**

- **Deque Mars Commuter** (inaccessible demo): [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>)

- **Deque Broken Workshop**: [https://broken-workshop.dequelabs.com/](<https://broken-workshop.dequelabs.com/>)

- **Good reference patterns (APG):** Modal dialog – [https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/](<https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/>) · Combobox – [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>)

- **Real site:** [https://www.amazon.in/](<https://www.amazon.in/>) (search → filters → add to cart) or [https://www.flipkart.com/](<https://www.flipkart.com/>) (search, filters, date-free pop-ups such as login)

- **2.1.4 check:** [https://github.com/](<https://github.com/>) and [https://www.youtube.com/](<https://www.youtube.com/>) (both have single-key shortcuts – find out how each passes or fails)

**Tools:** keyboard only, Chrome DevTools Console ( `document.activeElement` Live Expression), optional Accessibility Insights "Tab stops".

**Steps:**

1. Do the APG dialog and combobox examples first – note exactly how focus moves (initial focus, Esc, focus return, arrows). This is your "correct" baseline.

2. **Mars demo:** Tab from the address bar to the end. Record every element in order in a table: *# | Element | Reached? | Operable? | Focus visible? | Notes*.

3. Open every dropdown, date picker, tab panel and the video/modal on Mars: test initial focus, arrows, Esc, focus return, trap.

4. **Broken Workshop:** find at least one control that works only with a mouse and one place where focus is lost or invisible.

5. **Amazon/Flipkart:** complete one real task (search, apply a filter, open a product/train, open and close a pop-up) keyboard-only. After each action, check `document.activeElement` .

6. **GitHub/YouTube:** with focus on the page body press `?` , `s` , `/` , `k` , `j` , `t` . What happens? Can the shortcuts be disabled (GitHub: Settings → Accessibility → Keyboard shortcuts)?

7. Log at least **10 bugs** using the template; include one each for 2.1.1, 2.1.2 (or explain why none), 2.4.3, 2.4.7 and 2.1.4 (or a pass explanation).

**Expected-finding hints:** Mars has custom "buttons" made of `div` s that can't be focused, a carousel and tabs without arrow support, low-visibility focus, and a modal that doesn't trap or return focus. Big e-commerce sites often have hover- only mega-menus, date pickers that need a mouse, pop-ups where Esc does nothing, and focus jumping to the top after applying filters.

**Deliverable:** (a) the tab-order table for Mars; (b) a comparison note "APG dialog vs Mars modal" (5 bullets); (c) 10+ bug reports; (d) a one-line verdict per SC: 2.1.1, 2.1.2, 2.1.4, 2.4.3, 2.4.7.

**Time estimate:** 3 hours.

✅ **You are done when…**

- You completed at least one real user task with no mouse at all.

- Every modal you tested has results for: initial focus, focus containment, Esc, focus return.

- You can show `document.activeElement` evidence for at least one focus-loss bug (or confirm none).

- You can explain how GitHub or YouTube meets (or fails) 2.1.4.

## 9. Key takeaways

- Keyboard and screen-reader issues are the bulk of real-world accessibility bugs – master this pass.

- Keys: **Tab / Shift+Tab** between widgets, **Enter / Space** to activate, **arrows** inside widgets, **Esc** to close, an editor escape key (Option/Alt+Tab) where Tab

types.

- **Every** interactive part must work by keyboard, including third-party widgets and hover-only ⋮ menus and tooltips.

- Modals: focus goes **in** on open, stays **inside**, **Esc** closes, focus **returns to the** **trigger**.

- Focus must never be **lost**, **hidden off-screen** or **invisible**; order must be **logical** (2.4.3, 2.4.7).

- No keyboard traps (2.1.2); custom shortcuts must not clash; single-key shortcuts need off/remap/focus-only (2.1.4).

- Test with the screen reader **off and on** – Deque requires both for 2.1.1.

## Links preserved from PDF

- <https://app.notion.com/p/Session-02-Distinguishable-WCAG-1-4-Colour-Contrast-Resize-Reflow-Text-Spacing-Hover-Cont-409a50e0dca38137aaeeea50f3569c87?pvs=21>
