<!-- Converted from: Session 06 – Readable, Predictable, Input Assistan 409a50e0dca381299b7bf5c361c635a2.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 06 – Readable, Predictable, Input Assistance & Compatible (WCAG 3.1, 3.2, 3.3, 4.1)

> 💡 🎯 **What you will learn:**
>
> - How to test **page language** and **language of parts** (3.1.1, 3.1.2)
>
> - What makes a page **predictable**: no surprise changes on focus or input, consistent navigation, consistent identification (3.2.1–3.2.4)
>
> - How to test **form errors, labels, instructions, required fields, error** **suggestions and error prevention** (3.3.1–3.3.4)
>
> - How the screen reader rules from Session 05 map onto **4.1.2 Name,** **Role, Value**, and why **4.1.3 Status Messages** (toasts, "Loading…") is so often missed
>
> - Which checkpoints are automatic (axe) and which are a manual judgement call
>
> 🎥 Source: `A11ySession6.mp4` · Duration 39:12 · Presenter: Sathwika (questions from Badri)

**Before you start:** Session 05's **LNRSVD** rule (Label, Name, Role, State, Value, Descriptive) is used throughout. Basics such as the accessibility tree and ARIA are in **00 Start Here - Accessibility Foundations**. Tool set-up is in **80 Tools - Install &** **Usage Guide**. The full A/AA matrix and the LNRSVD template are in **90 Cheat** **Sheets - Shortcuts, WCAG Matrix, ARIA**.

## 1. Session summary

With keyboard and screen reader testing done, Sathwika finishes four more sections of the 79-checkpoint list, leaving 1.3 *Adaptable* and 2.5 *Pointer* *Accessible* for later. **3.1 Readable:** the `<html lang>` attribute is checked automatically by axe; "language of parts" (a passage in another language marked with its own `lang` ) must be checked manually. **3.2 Predictable:** focusing an element must not trigger a surprise. Badri asked about tooltips and pop-ups, and the answers covered the HackerRank Calendar Integrations pop-up (it opens only on click/Enter, focus goes to its close button first) and the pricing page's hover menus (which must also open for keyboard users). Changing an input, such as ticking a checkbox, must not close a modal. Navigation must appear in the same order on every page, and identical functions must have identical labels, names and alt text. **3.3 Input Assistance:** errors must be described in text ("Please name the template"), not by red colour alone. Every field needs a **persistent visible** **label** (placeholders that vanish while you type fail, as on the Tests page search), and labels or instructions must be sufficient. Required fields need a label marker, instructions or an error message; an asterisk alone *minimally* passes. Error messages should suggest the fix. Legal, financial and test-submission actions must be reversible, checked or confirmed (the candidate's "review and submit" satisfies this). **4.1 Compatible:** the parsing checkpoints are automatic. 4.1.2 Name/Role/Value and Custom Controls are where the LNRSVD screen-reader failures are logged; "Compatibility" is for features that don't work with a screen reader at all. **4.1.3 Status Messages**: toasts and "Loading…" messages must be announced without taking focus.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| `lang` **attribute** | HTML attribute that tells browsers and<br>screen readers which language text is<br>in, so the SR uses the right voice and<br>pronunciation | `<html lang="en-US">` ; `<p`<br>`lang="hi">`नमस्स्ते`</p>` |
| **Language of**<br>**parts** | A passage whose language differs<br>from the page default must carry its<br>own `lang` | A French quote on an English<br>page |
| **Change of**<br>**context** | A major change the user didn't expect:<br>new window, focus jumping, a different<br>page, content rearranged | A modal closing when you<br>tick a checkbox |
| **Cognitive**<br>**disability** | Conditions affecting memory, attention,<br>learning or problem solving.<br>Predictability helps these users most. | Users who rely on learned<br>positions of menus |
| **Tooltip** | Small text that appears on hover *or*<br>*focus* to explain a control | "Recommended time to solve<br>the question" |
| **Pop-over / pop-**<br>**up** | A panel that opens next to a trigger | "Schedule Interviews From<br>Your Calendar" |
| **Consistent**<br>**navigation** | Repeated menus appear in the same<br>relative order on every page | Candidates · Tests ·<br>Interviews · Library |
| **Consistent**<br>**identification** | Same function = same label,<br>accessible name and alt text<br>everywhere | "Create Interview" button on<br>two pages |
| **Error**<br>**identification** | Telling the user *in text* which field is<br>wrong and why | "Please name the template" |
| **Error suggestion** | Telling the user how to fix it | "Enter a date as<br>DD/MM/YYYY" |
| **Persistent visible**<br>**label** | A label that stays visible while the user<br>types (static or floating) | "Created in" above the<br>dropdown |
| **Placeholder** | Grey hint inside an input that<br>disappears on typing. Not a label. | "Search for a test…" |
| **Floating label** | A label that starts inside the field and<br>moves above it when you type<br>(allowed because it stays visible) | Material-style text fields |
| **Required field**<br>**indicator** | A marker that a field must be filled:<br>asterisk (\*), "(required)", instructions,<br>or an error | "Select Role \*" |
| **Error prevention** | For legal, financial or exam data: let<br>users reverse, review or confirm<br>before submitting | "Review & submit" before<br>ending a test |
| **Parsing** | Whether HTML is well-formed (tags<br>closed, no duplicate IDs). Removed<br>from WCAG 2.2. | Unclosed `<div>` |
| **Status message** | A message about a result, progress or<br>state that appears **without** taking focus | Toast "Template created<br>successfully", "Loading…" |
| **Live region** | An area marked `role="status"` ,<br>`role="alert"` or `aria-live` so screen<br>readers announce changes<br>automatically | `<div role="status">Loading…`<br>`</div>` |

## 3. In-depth notes

### 3.1 Recap & plan \[00:00\]

- Session 05 covered screen reader testing: the six rules (Label, Name, Role, State, Value, Descriptive) plus read mode and focus mode.

- Today: **3.1, 3.2, 3.3, 4.1**. Sections **1.3 Adaptable** and **2.5 Pointer Accessible** are left for the end.

### 3.2 Guideline 3.1 – Readable \[01:00\]

**SC 3.1.1 Language of Page (Level A)**

- **Rule:** the page's default language is set with the HTML `lang` attribute, using a valid code ( `en` , `en-US` , `hi` , `fr` …).

- **Test:** DevTools → Elements → look at the very first `<html>` tag. axe catches a missing or invalid `lang` automatically (rules `html-has-lang` , `html-lang-valid` ), so there is little to check manually `[01:30]` .

![Inspecting the page-language attribute](assets/session-06/s06-p05-img01.png)

> **AI image explanation (PDF page 5):** Chrome’s Elements panel highlights the root html element on the login page, including lang="en-US". This is the programmatic page-language information relevant to screen-reader pronunciation.

The `<html lang="en-us"&gt;` attribute at the top of the DOM. That alone passes 3.1.1. A missing or

bogus value fails (axe flags it).

**SC 3.1.2 Language of Parts (Level AA)** `[02:00]`

- **Rule:** any passage in a language *different from the page default* must be marked with its own `lang` (e.g. `<span lang="es">` ).

- **Exceptions:** proper names, technical terms, words of indeterminate language, and words that have become part of the surrounding language ("rendezvous" in English).

- **Manual only** `[03:01]` : axe can't know that a sentence is in Hindi. Look for foreign-language content (quotes, language pickers, testimonials, localised banners), then inspect for `lang` .

- *Tip (general):* language selector links ("िहन्न्दी", "Español") should carry `lang` too, so the SR pronounces them correctly.

**Fail example:** an English page shows a Hindi testimonial with no `lang="hi"` , and NVDA reads it with an English voice, producing gibberish.

### 3.3 Guideline 3.2 – Predictable \[03:30\]

Sathwika's framing: these are **judgement calls**. You have to decide whether a behaviour is unexpected.

**SC 3.2.1 On Focus (Level A)** `[03:50]`

- **Rule:** when an element **receives focus**, it must not cause a substantial change: a new window, a pop-up, focus jumping elsewhere, or the page changing.

- **Why:** people with cognitive disabilities (and SR users) must be able to predict what happens next.

- **Example** `[05:08]` **:** tabbing onto "Create Interview" opens an unrelated window. That fails.

- **Test:** Tab through every element *without pressing Enter*. Nothing should open, submit or move focus by itself.

**Badri's questions:**

- *"Tooltips open a pop-over when focused. Is that a bug?"* No `[05:40]` . Tooltips **must** appear on focus so that keyboard users get the same info as mouse users ("Recommended time to solve the question"). The SR reads the tooltip content. It should be exposed as a tooltip ( `role="tooltip"` + `aria-describedby` ), not announced as a "pop-up" `[08:01]` .

- *"Focus on the Remove button jumps back to the modal's X. Is that a bug?"* Yes `[07:02]` : unexpected focus movement.

**Calendar Integrations example** `[09:00]` **:** on Interviews, "Calendar Integrations" opens its pop-over only when **clicked** (not on hover), so for keyboard users it must open only on **Enter/Space**, not on focus. After it opens, the first Tab lands on

the **close (X)** button, the first interactive element inside, and then the Google Calendar / Microsoft Outlook buttons `[10:00]` . Pass.

![Calendar integrations popover with focus outline](assets/session-06/s06-p07-img01.png)

> **AI image explanation (PDF page 7):** The calendar popover offers Google Calendar, Microsoft Outlook, Read More, and a close control. Its outline and surrounding page provide an example for checking focus behaviour when additional content appears.

Opened with Enter, not on focus. Inside, focus goes first to the X, then Google Calendar,

Microsoft Outlook, Read More.

![Calendar popover remaining open on the interview list](assets/session-06/s06-p08-img01.png)

> **AI image explanation (PDF page 8):** The calendar panel is still visible over the interview page with a prominent outline. The example supports examining whether focus alone causes unexpected changes and how the panel can be dismissed.

The keyboard trigger matches the mouse trigger (a click), which is what "predictable" means.

**Pricing page mega-menus** `[10:30]` **:** on [hackerrank.com](<http://hackerrank.com/>), Products / Solutions / Resources open on **mouse hover**, so keyboard users must also be able to open them (on focus or Enter). The principle: keyboard behaviour must mirror mouse behaviour. If hover opens it, keyboard focus may open it; if hover doesn't, focus shouldn't.

![Products mega-menu on the pricing page](assets/session-06/s06-p09-img01.png)

> **AI image explanation (PDF page 9):** A large Products menu is open, with Screen outlined and other products and features listed alongside it. The screenshot demonstrates repeated navigation and the behaviour of a focused menu item.

The Products menu opens on hover. Check that keyboard users can open it and Tab into it, and

that Esc closes it.

> 💡 ⚠ **Note:** opening a hover menu when it receives focus is *not* a 3.2.1
>
> failure, because a menu showing its own submenu is not a change of *context*. The real requirements here are **2.1.1 Keyboard** (it must be operable by keyboard) and **1.4.13 Content on Hover or Focus (AA)**: content that appears on hover/focus must be **dismissible** (Esc), **hoverable** (you can move the pointer onto it) and **persistent** (it stays until dismissed). Log hover-only menus under 2.1.1, and tooltips that vanish or can't be dismissed under 1.4.13.

**SC 3.2.2 On Input (Level A)** `[11:04]`

- **Rule:** changing a setting (typing, ticking a checkbox, choosing a radio or select option) must not trigger a change of context unless the user was warned beforehand.

- **Real HackerRank bug** `[11:20]` **:** in a modal, ticking or unticking a checkbox closed the **entire modal**. Expected: only the checkbox toggles.

- Other classic fails: choosing a country in a dropdown immediately navigates to a new page; the last OTP digit auto-submits a form with no warning.

- **Pass patterns:** changes apply after an explicit **Submit/Apply** button, or a note says "Selecting an option will reload the page".

**SC 3.2.3 Consistent Navigation (Level AA)** `[12:06]`

![Consistent Navigation Patterns checkpoint](assets/session-06/s06-p10-img01.png)

> **AI image explanation (PDF page 10):** Deque’s guidance says repeated navigation components should appear in the same relative order across pages. Its testing steps compare menus, search fields, and other repeated navigation aids.

The Reality Check says "I don't have to relearn the order or location as I navigate through a site."

That is the whole test.

- **Rule:** navigation repeated on several pages (menus, search, footer links) appears in the **same relative order** every time.

- **HackerRank:** the top nav (Hire, Candidates, Tests, Interviews, Library, More) is identical on Home, Library, Interviews… and must stay so in new products (e.g. SkillUp) `[13:01]` .

- **Test:** open 5+ pages; compare the order of nav items, the search location and the footer. "Relative order" means items may be *added* (e.g. Admin for admins), but the existing ones must not be reshuffled.

**SC 3.2.4 Consistent Identification (Level AA)** `[14:01]`

- **Rule:** components with the **same function** across pages are identified consistently: the same **label**, **accessible name** and **text alternative**.

- **Example:** "Create Interview" on Interviews and inside a test must use the same text, the same element type (button, not link) and the same accessible name. The HackerRank logo's alt text should be the same in every product ("HackerRank logo", not "HackerRank website logo" in one place and "HR" in another) `[15:01]` .

- **Test:** during SR checks (LNRSVD), compare labels and names of repeated components; inspect `alt` on repeated images.

> 💡 ⚠ **Note:** consistent means *same function, same name*. It does not
>
> require identical wording when the function differs. "Save question" and "Save template" are fine.

### 3.4 Guideline 3.3 – Input Assistance \[16:30\]

**SC 3.3.1 Error Identification (Level A)** `[16:30]`

- **Rule:** when an input error is **automatically detected**, the field in error is identified and the error is described **in text**.

- **Demo** `[17:05]` **:** Interviews → Templates → **Create template** → leave the name empty → Create. A text message appears: "Please name the template". A red border alone would fail, because colour is not enough (1.4.1).

![Required template-name error in a dialog](assets/session-06/s06-p12-img01.png)

> **AI image explanation (PDF page 12):** The Create New Template dialog has an empty template-name input outlined in red and the message “Please name the template.” This demonstrates a visible, field-specific error rather than a colour change alone.

Text + red outline = passes 3.3.1. The message also tells you what to do, so it passes 3.3.3 Error

Suggestion as well.

![Error Suggestion checkpoint](assets/session-06/s06-p12-img02.png)

> **AI image explanation (PDF page 12):** The methodology says automatically detected input errors should receive timely, accessible suggestions for correction where appropriate. It discusses required fields, format errors, and security-related exceptions.

Also check with a screen reader that the error is announced and tied to the field ( `aria-describedby` ,

`aria-invalid="true"` ).

**How to test (full):** submit every form empty, then with wrong formats. For each error: is it in text? Next to the field? Is the field identified? Is it **announced** by the SR (via `aria-describedby` /live region, or focus moving to the first error)? Is it visible at 200% zoom?

**SC 3.3.2 Labels or Instructions (Level A), part 1: Visible Labels** `[17:30]`

Sathwika's three rules:

1. **Every field needs a visible label** (Show, Search, Created in), unless an **icon** conveys the purpose (e.g. the filter icon) and product chose that `[18:02]` . A few months ago these Interviews labels were missing and had to be added.

2. **Icons can stand in for a visible label** (but still need an accessible name, as in Session 05).

3. **Labels must persist** while you type: a static label above the field, or a *floating* label that moves up. A **placeholder used as the label fails**, because it vanishes once you type `[19:05]` .

![Candidate search text on the interview list](assets/session-06/s06-p13-img01.png)

> **AI image explanation (PDF page 13):** The global candidate-search box contains typed text while the interview-list interface remains visible. It is used to examine input behaviour and whether entry alone causes an unexpected change of context.

Pass: "Show", "Search" and "Created in" stay visible above the controls while you interact with

them.

![Test-list filters and labels](assets/session-06/s06-p14-img01.png)

> **AI image explanation (PDF page 14):** The Tests page shows search, label checkboxes, owner filters, and starred items. These controls provide examples for checking visible labels, instructions, and consistent identification.

Fail: "Search for a test…" is only a placeholder. Type in the box and the text disappears, so there

is no persistent label. Sathwika logged this one as an issue `[20:30]` .

- On **Library**, the search placeholder disappears too, but it is OK because there is already a separate visible label above it `[21:01]` .

**SC 3.3.2 part 2: Missing Instructions** `[21:30]`

- **Rule:** labels or instructions must be **sufficient** for the user to complete the field correctly: formats, constraints, consequences.

- Like rule 6 of LNRSVD ("descriptive enough"), this is a **judgement call** and often a product decision. Log it when a label is irrelevant or the instructions are clearly missing.

- **Example** `[22:03]` **:** in Interview Details, helper text such as "Used for invitation and linking previous data" and "Selecting this template will assign the questions and scorecard to your interview" are good instructions.

![Interview form with helper instructions](assets/session-06/s06-p15-img01.png)

> **AI image explanation (PDF page 15):** The Interview Details panel contains labelled fields and explanatory text under the template selector. The highlighted helper sentence explains that choosing a template assigns its questions and scorecard.

Helper text tells the user what the field does. Instructions like these are what 3.3.2 looks for. They should also be tied to the input with `aria-describedby` so screen readers read them.

**SC 3.3.2 part 3: Required Form Fields** `[23:03]`

**At least one** of these must be true for every required field:

1. The **label** (or group label / `<legend>` ) shows that it is required, e.g. "Name (required)" or an asterisk;

2. **Text instructions at the start of the form** say which fields are required;

3. An **error message** says which required fields were skipped.

![Required Form Fields checkpoint and asterisk note](assets/session-06/s06-p16-img01.png)

> **AI image explanation (PDF page 16):** The guidance discusses identifying required fields and highlights a note about asterisks. It recommends explaining the asterisk convention, such as stating that required fields are marked with “*”.

Deque's note: an asterisk alone "minimally passes". Better to add "Required fields are marked

with \*" at the top of the form.

- **Create New Template** uses asterisks (Select Role \*, Template name \*) with no legend, so it *minimally* passes. Log it as an improvement for the HRDS team to decide on `[26:08]–[27:00]` .

- Deque's other notes: a single-field form with no visible indicator *passes* if its submit stays disabled until filled. A multi-field form with no indicator and a disabled submit *fails*, because the user can't tell what's missing.

> 💡 ⚠ **Note:** the asterisk must also be exposed **programmatically**: add the
>
> `required` or `aria-required="true"` attribute so screen readers say "required". An asterisk in a `<span>` that is read as "star" (or not at all) is a 1.3.1 / 4.1.2 issue. Check with your screen reader.

**SC 3.3.3 Error Suggestion (Level AA)** `[27:00]`

- **Rule:** if an error is automatically detected *and* suggestions are known, give the suggestion in text, unless that would compromise security (e.g. "wrong password" without revealing which part is wrong).

- **Difference from 3.3.1:** 3.3.1 = *identify* the error; 3.3.3 = *tell how to fix it*. "Please name the template" does both `[28:07]` .

- **Good suggestions:** "Enter a date in DD/MM/YYYY format", "Password must have at least 8 characters, including a number", "Did you mean [gmail.com](<http://gmail.com/>)?".

**Weak:** "Invalid input".

**SC 3.3.4 Error Prevention (Legal, Financial, Data) (Level AA)** `[28:30]`

- **Applies to:** pages that cause **legal commitments, financial transactions,** **changes to user-controllable data in storage, or submission of test** **responses**.

- **At least one** must be true: **reversible** (undo/cancel), **checked** (input validated with a chance to correct), or **confirmed** (review step or confirmation checkbox before final submission).

- **HackerRank** `[30:00]` **:** the candidate test attempt offers **review before submit**, which passes. Most other recruiter pages don't involve legal or financial data. But irreversible deletes (deleting a test, archiving candidates) should have a confirmation dialog, and that is worth checking.

> 💡 ⚠ **Note:** "student exam responses" is explicitly listed in WCAG's
>
> definition, so the **candidate test submission** is squarely in scope for HackerRank. Also check "End test" confirmation and whether auto- submit on time-out warns the user (see 2.2.1 in Session 04).

### 3.5 Guideline 4.1 – Compatible \[30:40\]

**SC 4.1.1 Parsing: checkpoints a–d** `[31:01]`

Start and end tags, nesting according to spec, duplicate attributes and unique IDs. All of it is **automated** (axe classifies it). The Auditor says b, c and d can be skipped if 4.1.1.a is covered `[32:00]` .

> 💡 ⚠ **Note:** in **WCAG 2.2, SC 4.1.1 Parsing is obsolete and removed**. For
>
> WCAG 2.0/2.1 audits it is treated as always satisfied, per W3C errata. Real problems such as **duplicate IDs** that break `aria-labelledby` or `<label` `for>` are now logged under **1.3.1** or **4.1.2**. Mention this in interviews; it shows you are up to date.

**SC 4.1.2 Name, Role, Value (Level A)** `[33:01]`

![Name, Role, Value checkpoint marked failed](assets/session-06/s06-p18-img01.png)

> **AI image explanation (PDF page 18):** Deque’s Name, Role, Value page is marked as failed and states that controls’ information must be programmatically determinable. Its assistive-technology steps ask testers to inspect the information conveyed by each control.

In this audit 4.1.2.a is Failed, as expected: most screen reader bugs from Session 05 land here.

How Deque splits it, and where to log LNRSVD failures:

| Auditor<br>checkpoint | What goes here | LNRSVD items |
| --- | --- | --- |
| **4.1.2.a Name,**<br>**Role, Value** | The name, role or value of a standard HTML<br>control isn't exposed correctly | **N, R, V** |
| **4.1.2.b Custom**<br>**Controls** | Custom widgets (ARIA or JS-built: menus,<br>comboboxes, tabs, sliders) that don't follow<br>WAI-ARIA, e.g. missing state or wrong label | **L, S** (and N/R/V for<br>custom widgets) |
| **4.1.2.c**<br>**Compatibility** | An entire feature doesn't work with a screen<br>reader at all | the whole<br>component |

- **Compatibility example** `[35:08]` **:** if the whole *Create new template* flow can't be used with VoiceOver, log it under 4.1.2.c, not as a list of missing names.

- All three use the same four AT steps: go through the content sequentially, access every component by keyboard with the SR on, confirm the announcements, and confirm it is fully operable.

**SC 4.1.3 Status Messages (Level AA)** `[36:05]` **, "very important and often** **missed"**

![Status Messages checkpoint](assets/session-06/s06-p19-img01.png)

> **AI image explanation (PDF page 19):** The guidance explains that status messages should be available to assistive technologies without requiring focus to move to them. It lists examples such as success results, waiting states, progress, and errors.

"Ensure that status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus."

- **What counts as a status message:** a change that gives the result of an action ("Template created successfully"), a waiting state ("Loading…"), progress ("Uploading 3 of 5"), or errors that appear without focus moving to them. The key is that **it doesn't receive focus**.

- **Rule:** the SR must announce it **without focus moving to it**.

- **HackerRank examples** `[36:30]` **:** switching to "My templates" shows **Loading…**; creating a template shows a green toast **"Template created** **successfully"**; page navigations show a loading indicator. With the SR on, press Create and you should *hear* the toast even though focus stays put `[37:04]` .

![Template-created success notification](assets/session-06/s06-p20-img01.png)

> **AI image explanation (PDF page 20):** A green “Template created successfully” notification appears above a newly created template page. It is an example of a visual status message whose appearance also needs to be conveyed to screen-reader users.

A classic status message. It must be in a live region ( `role="status"` / `aria-live="polite"` ) so

VoiceOver/NVDA read it automatically.

![Completed Create New Template dialog](assets/session-06/s06-p21-img01.png)

> **AI image explanation (PDF page 21):** The template dialog contains a selected role and a populated template name, with the Create button available. It shows the form state immediately before the action that triggers a success message.

Watch for both status messages: the "Loading…" state and the success toast. Each must be

announced without focus moving.

![Loading notification on the Tests page](assets/session-06/s06-p21-img02.png)

> **AI image explanation (PDF page 21):** The Tests page displays a small “Loading...” notification above the list. This waiting-state message provides another example for checking status announcements without moving focus.

"Loading…" is a status message too. Silence from the screen reader here is a 4.1.3 failure.

**How to fix (general):** put an empty container in the DOM on page load, e.g. `<div` `role="status" aria-live="polite"></div>` , and inject the text when needed. For urgent errors use `role="alert"` (assertive). The container must exist *before* the text is added, or many screen readers won't announce it.

### 3.6 Where we are \[38:00\]

Of the 79 checkpoints, only **2.5 Pointer Accessible** (4 points) and **1.3 Adaptable** remain. Everything important has been covered.

## 4. Tools shown in this session

| Tool | What it is / how it was used | Video vs general |
| --- | --- | --- |
| **Deque axe Auditor** | Checkpoint pages for 3.1.1 → 4.1.3,<br>showing Passed/Failed status, Notes<br>and Reality Checks | Video |
| **79 Accessibility**<br>**Checklist** (Google<br>Sheet) | LNRSVD rule rows as the reference for<br>4.1.2 | Video `[00:00]` |
| **Chrome DevTools** | Inspect `<html lang>` and element<br>attributes | Video `[01:30]` ,<br>`[03:01]` |
| **Keyboard** | Tab through Interviews and the pricing<br>page for 3.2.1 | Video |
| **VoiceOver** | Referenced for tooltip, error and status<br>message announcements | Video (discussed),<br>General (do it) |
| **axe DevTools** | Catches `lang` and parsing issues<br>automatically | Mentioned |

**Checking** `lang` **in DevTools** *(video)*: right-click the page → **Inspect** → scroll to the top of **Elements** → read `<html lang="…">` . *(General)* For language of parts, press `Cmd/Ctrl + F` in Elements and search for `lang=` . Or run in the Console: `[...document.querySelectorAll('[lang]')].map(e => e.tagName + ' ' + e.lang)` .

**Checking live regions** *(general)*: in Elements, search for `aria-live` , `role="status"` or `role="alert"` , and find the container the toast is injected into. With VoiceOver/NVDA on, trigger the action and listen. NVDA's **Speech Viewer** (NVDA

menu → Tools → Speech Viewer) and VoiceOver's caption panel show what was announced.

**axe DevTools for 3.1.1 / 4.1.1** *(general)*: run a full-page scan (see **Tools §1**) and look for `html-has-lang` , `html-lang-valid` , `valid-lang` , `duplicate-id-aria` .

## 5. How to test it yourself – step-by-step checklist

**3.1 Readable**

`<html lang>` exists and is valid (axe or DevTools).

Any foreign-language passage has its own `lang` .

**3.2 Predictable**

Tab through everything without activating anything: no new windows, submits, focus jumps or page changes.

Tooltips show on focus, are announced, can be dismissed with Esc, and stay while hovered (1.4.13).

Hover-to-open menus also open with the keyboard; click-to-open pop-overs open only with Enter/Space.

Pop-overs/modals: focus moves inside, to the first interactive element (often X), and Esc closes.

Changing any input (checkbox, radio, select, typing) doesn't close dialogs, navigate or submit by itself.

The nav order is identical across 5+ pages.

Repeated components (buttons, logos, icons) have the same label, name and alt everywhere.

**3.3 Input Assistance**

Submit each form empty and with bad data. Is the error in text, near the field, identified, and announced by the SR?

Every field has a persistent visible label (or a meaningful icon + accessible name). No placeholder-only labels.

Instructions exist for formats and consequences, and are linked with `aria-` `describedby` .

Required fields are indicated (label, instruction or error); `required` / `aria-required` is exposed; any asterisk is explained.

Errors suggest a fix where possible.

Legal, financial or test-submission actions are reversible, checked or confirmed.

**4.1 Compatible**

Run axe for parsing and ARIA rule issues (log them under 1.3.1/4.1.2 for WCAG 2.2).

LNRSVD for every control (Session 05). Log N/R/V → 4.1.2.a, label/state of custom widgets → 4.1.2.b, whole features unusable → 4.1.2.c.

Trigger every toast, loader, "x results found" and inline success message: is it announced without focus moving?

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| `<html>` has no `lang` | 3.1.1 (A) | Serious | `[3.1.1] Login: <html>`<br>`element missing lang`<br>`attribute` |
| Foreign-language text<br>without `lang` | 3.1.2 (AA) | Moderate | `[3.1.2] Careers: Hindi`<br>`testimonial lacks`<br>`lang="hi"; read with`<br>`English voice` |
| Focus on a control opens<br>a new window or pop-up | 3.2.1 (A) | Serious | `[3.2.1] Interviews:`<br>`tabbing onto Calendar`<br>`Integrations opens pop-`<br>`over without activation` |
| Checkbox closes the<br>modal | 3.2.2 (A) | Serious | `[3.2.2] Interview`<br>`details: toggling "Send`<br>`invite" checkbox closes`<br>`the whole modal` |
| Select navigates on<br>change | 3.2.2 (A) | Serious | `[3.2.2] Settings:`<br>`choosing a language in`<br>`dropdown reloads page`<br>`without warning` |
| Nav order differs<br>between products | 3.2.3 (AA) | Moderate | `[3.2.3] SkillUp: global`<br>`nav order differs from`<br>`HackerRank for Work` |
| Same button named<br>differently | 3.2.4 (AA) | Minor | `[3.2.4] "Create`<br>`Interview" announced as`<br>`"New interview" on Tests`<br>`page` |
| Error shown by red<br>border only | 3.3.1 (A), 1.4.1<br>(A) | Serious | `[3.3.1] Create template:`<br>`empty name shows only red`<br>`border, no text error` |
| Error not announced by<br>SR | 3.3.1 (A), 4.1.3<br>(AA) | Serious | `[3.3.1] Create template:`<br>`"Please name the`<br>`template" not announced`<br>`by VoiceOver` |
| Placeholder-only label | 3.3.2 (A) | Serious | `[3.3.2] Tests: "Search`<br>`for a test" has no`<br>`persistent visible label`<br>`(placeholder only)` |
| Missing format<br>instructions | 3.3.2 (A) | Moderate | `[3.3.2] Schedule`<br>`interview: date field has`<br>`no format hint` |
| Required asterisk<br>unexplained / not<br>exposed | 3.3.2 (A), 1.3.1<br>(A) | Minor | `[3.3.2] Create template:`<br>`asterisks not explained;`<br>`fields lack aria-`<br>`required` |
| Error doesn't say how to<br>fix | 3.3.3 (AA) | Moderate | `[3.3.3] Profile: phone`<br>`error says "Invalid"`<br>`without expected format` |
| Irreversible delete<br>without confirmation | 3.3.4 (AA) | Serious | `[3.3.4] Tests: "Delete`<br>`test" deletes immediately`<br>`without confirmation or`<br>`undo` |
| Control missing<br>name/role/value | 4.1.2 (A) | Critical | `[4.1.2] Templates: kebab`<br>`menu button has no`<br>`accessible name` |
| Custom dropdown<br>doesn't announce | 4.1.2 (A) | Serious | `[4.1.2] Library:`<br>`difficulty filter does` |
| expanded/collapsed |  |  | `not expose aria-expanded` |
| Feature unusable with SR | 4.1.2 (A) | Critical | `[4.1.2] Whiteboard`<br>`question: canvas tools`<br>`cannot be operated with`<br>`VoiceOver` |
| Toast / loader not<br>announced | 4.1.3 (AA) | Serious | `[4.1.3] Templates:`<br>`"Template created`<br>`successfully" toast not`<br>`announced by screen`<br>`reader` |

## 7. Interview / revision questions

1. **How do you test 3.1.1 vs 3.1.2?** 3.1.1: check `<html lang>` (axe automates it). 3.1.2: find passages in other languages manually and inspect for their own `lang` .

2. **A tooltip appears when a button gets keyboard focus. Is that a 3.2.1 failure?** No. Tooltips should appear on focus. 3.2.1 is about *changes of context* (new windows, focus jumps, navigation). The tooltip must also meet 1.4.13 (dismissible, hoverable, persistent).

3. **Ticking a checkbox closes a modal. Which SC?** 3.2.2 On Input (A).

4. **Difference between 3.2.3 and 3.2.4?** 3.2.3: repeated *navigation* in the same relative order. 3.2.4: components with the same *function* identified consistently (label, name, alt).

5. **Is a placeholder an acceptable label? What about a floating label?** A placeholder alone is not, because it disappears. A floating label is acceptable because it stays visible.

6. **Name the three ways to indicate required fields.** In the label/legend, instructions at the start of the form, or an error that names the skipped fields. Also expose `required` / `aria-required` .

7. **3.3.1 vs 3.3.3?** 3.3.1 identifies and describes the error in text; 3.3.3 suggests how to fix it (unless that would harm security).

8. **When does 3.3.4 apply, and what satisfies it?** Legal, financial, stored-data changes or test submissions. It is satisfied by making the action reversible,

checked or confirmed.

9. **Is 4.1.1 Parsing still tested?** It is removed in WCAG 2.2 and treated as always passing for 2.0/2.1. Duplicate-ID problems are logged under 1.3.1/4.1.2.

10. **What is a status message, and how is it made accessible?** A message about

a result, waiting state, progress or error that appears without focus. Use a pre-existing live region ( `role="status"` , `aria-live="polite"` , or `role="alert"` ) so screen readers announce it automatically (4.1.3, AA).

## 8. 🧪 Hands-on task

**Objective:** test forms and dynamic feedback end to end. Produce findings for 3.2.x, 3.3.x and 4.1.3.

**Sites**

- W3C BAD *before* survey/tickets forms: [https://www.w3.org/WAI/demos/bad/before/survey.html](<https://www.w3.org/WAI/demos/bad/before/survey.html>) and [https://www.w3.org/WAI/demos/bad/before/tickets.html](<https://www.w3.org/WAI/demos/bad/before/tickets.html>) (compare with `/after/` )

- Deque Mars Commuter booking form: [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>)

- Washington AU "before" page: [https://www.washington.edu/accesscomputing/AU/before.html](<https://www.washington.edu/accesscomputing/AU/before.html>)

- A real form: [https://www.naukri.com/](<https://www.naukri.com/>) (registration/login) or [https://www.gov.uk/](<https://www.gov.uk/>) (any "start now" service, a strong reference for good error messages)

- Language of parts: [https://www.india.gov.in/](<https://www.india.gov.in/>) (look for the Hindi/English toggle and mixed-language content)

**Tools:** keyboard, VoiceOver or NVDA (with caption panel / Speech Viewer), Chrome DevTools, axe DevTools. See the **Tools guide**.

**Steps**

1. **3.1 (10 min):** on [india.gov.in](<http://india.gov.in/>) and the W3C BAD pages, inspect `<html lang>` . Find one passage or language link in another language and check its `lang` .

2. **3.2.1 / 3.2.2 (20 min):** on BAD *before*, Tab through the survey and tickets pages, then change every select, radio and checkbox. Note any auto-submit, auto-navigation or focus jump. Compare with `/after/` .

3. **3.2.3 / 3.2.4 (10 min):** on BAD *before*, compare nav order and repeated link names across Home, News, Tickets and Survey.

4. **3.3.1–3.3.3 (30 min):** submit the BAD tickets form, the Mars booking form and one real form ([gov.uk](<http://gov.uk/>) or Naukri) empty, then with wrong formats. For each error, record: text or colour only? Field identified? Fix suggested? Announced by the SR? Does focus move to the error summary?

5. **3.3.2 labels (15 min):** list every field. Does it have a persistent visible label? Is there placeholder-only text? Are required fields marked, explained and exposed ( `required` / `aria-required` )?

6. **3.3.4 (10 min):** on Mars, follow the booking flow to the final step. Is there a review or confirm step before "buying"?

7. **4.1.3 (15 min):** with the SR on, trigger messages: form success, "x results", loading spinners. Inspect for `aria-live` / `role="status"` / `role="alert"` . [gov.uk](<http://gov.uk/>)'s error summary is a good reference pattern.

**What to look for / hints:** BAD *before* has placeholder or unlabeled fields, colour- only required markers, vague errors and a select that changes context. The *after* version shows the correct patterns. Mars has missing labels and errors that aren't announced. [gov.uk](<http://gov.uk/>) should mostly **pass**: an error summary at the top with links to fields, inline errors and labels with hints. Use it as your "what good looks like".

**Deliverable:** a findings table `Site | Page | Element | SC | Level | Pass/Fail | Evidence` `(screenshot / quoted SR output) | Suggested fix` , with at least **12 rows** covering every SC from 3.1.1 to 3.3.4 plus 4.1.3, and **4 full bug reports** (title in `[SC] Page: problem` format, steps, actual, expected, impact, fix).

**Time:** about 2 hours.

✅ **You are done when…** you have personally watched a form error get announced (or not) by a screen reader, you have found at least one placeholder- only label, one colour-only or vague error and one silent status message, and you can explain why each fails, citing the SC number and level.

## 9. Key takeaways

- `lang` on `<html>` is automatic (axe). **Language of parts** needs a manual check.

- **Predictable** means focus never triggers surprises, input changes never change context, nav order is stable and the same function always gets the same name.

- Keyboard behaviour must **mirror mouse behaviour**: hover menus must be keyboard-operable, and click-only pop-overs open only with Enter/Space.

- Errors must be **in text**, identify the field, suggest a fix, and be **announced** by the screen reader.

- Every field needs a **persistent visible label**. A placeholder is not a label. Explain required markers and expose them programmatically.

- Legal, financial and **test submission** actions need undo, validation or a review/confirm step.

- Log screen-reader failures under **4.1.2** (a: name/role/value; b: custom controls/state; c: whole feature incompatible). **4.1.1** is obsolete in WCAG 2.2.

- **Status messages** (toasts, "Loading…", results counts) must be announced without focus. This is the most commonly missed AA check.
