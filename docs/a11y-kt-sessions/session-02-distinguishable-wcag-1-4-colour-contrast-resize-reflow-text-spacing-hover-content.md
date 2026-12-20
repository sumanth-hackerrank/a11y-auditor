<!-- Converted from: Session 02 – Distinguishable (WCAG 1 4) Colour, Co 409a50e0dca38137aaeeea50f3569c87.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 02 – Distinguishable (WCAG 1.4): Colour, Contrast, Resize, Reflow, Text Spacing & Hover Content

> 💡 🎯 **What you will learn:**
>
> - How to test that **colour is never the only way** information is shown (1.4.1), including link colour
>
> - How to measure **contrast ratios** with the Colour Contrast Analyser (CCA) and Chrome DevTools, and the exact thresholds: **4.5:1**, **3:1**, large-text rules
>
> - How to test **Resize text (200 %)** and **Reflow (320 px)**, and when two-way scrolling is allowed
>
> - How to check **non-text contrast** for borders, focus rings, selected/hover states and icons (1.4.11)
>
> - How to test **images of text**, **text spacing** (with the bookmarklet) and **content on hover or focus** (tooltips, dropdowns)

> 💡 🎥 Source: `A11ySession2.mp4` · Duration 34:36 · Presenter: Sathwika
>
> (question from Vinuthana) 📚 Related pages: 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) · 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) (CCA, Text Spacing bookmarklet, Chrome DevTools) · ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>) · Previous: 🎓 Session 01 –

> Foundations, axe DevTools Scans, Text Alternatives (1.1) & Time-based Media (1.2)

## 1. Session summary

Session 2 skips 1.3 (it needs more semantics knowledge, so it comes later) and covers guideline **1.4 Distinguishable** – the rules that make content easy to **see** **and hear**, especially for low-vision and colour-blind users. The presenter shows each Deque checkpoint, then a real issue Deque logged on HackerRank, and how it was fixed. Topics in order: **Color as Information** (the yellow "starred test" icon), **Link Color Contrast**, **Audio Control**, **Color Contrast** for regular and large text (measured with the **Colour Contrast Analyser** and DevTools), **Resize (200 %)** and **Reflow (320 × 256 viewport)**, **Non-text Contrast** for active UI components (checkbox borders), their **states** (focus ring, selected environment card, hover – using DevTools' forced element states), and **graphical objects** (icons), then **Images of Text**, **Text Spacing** (bookmarklet) and **Content on Hover or Focus**. A key reminder at the start: always read the **full Testing Methodology** of each checkpoint, because the exceptions there stop you from logging invalid bugs. The session ends by noting that **keyboard navigation** – next session – is where ~70 % of accessibility bugs are found.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Distinguishable**<br>**(1.4)** | WCAG guideline: make it easy to see<br>and hear content, and to separate<br>foreground from background. | Text that's dark enough on<br>its background. |
| **Contrast ratio** | A number from **1:1** (same colour) to<br>**21:1** (black on white) saying how<br>different two colours are in<br>brightness. Written "4.5:1" (*not*<br>"1:4.5"). | `#767676` on white = 4.54:1<br>(just passes). |
| **Foreground /**<br>**background colour** | Text/icon colour vs the colour right<br>behind it. | Grey label (foreground) on<br>white card (background). |
| **Regular vs large**<br>**text** | Large = ≥ **24 px (18 pt)** normal<br>weight, or ≥ **18.66 px (14 pt) bold**<br>(the video rounds this to 19 px).<br>Everything smaller is regular. | 22 px normal text = regular<br>→ needs 4.5:1. |
| **Colour-blindness**<br>**(colour vision**<br>**deficiency)** | Difficulty telling certain colours<br>apart (red/green most common, ~8<br>% of men). | Can't tell a red "error" border<br>from a grey one. |
| **Colour Contrast**<br>**Analyser (CCA)** | Free desktop app (TPGi) with an<br>**eyedropper** to pick any two colours<br>on screen and show the ratio +<br>WCAG pass/fail. | Picking the star's orange and<br>the white background →<br>3.1:1. |
| **Hex code** | A colour written as 6 hex digits. | `#204F80` (link blue),<br>`#FFFFFF` (white). |
| **Zoom / resize** | Making the page bigger with<br>browser zoom (Ctrl/Cmd + "+"). | 100 % → 200 %. |
| **Reflow** | Content re-arranging into one<br>column on a narrow screen so you<br>don't have to scroll sideways. | At 320 px wide, a table of<br>cards becomes a vertical list. |
| **Viewport** | The visible area of the browser<br>window (in CSS pixels). | 320 × 256 px in DevTools. |
| **Non-text contrast** | Contrast for things that aren't text:<br>component borders, focus rings,<br>icons, chart lines. | A checkbox border must be<br>3:1 against the page. |
| **Visual boundary /**<br>**hit area** | The edge you can see that shows<br>where a control is; the area you can<br>click. | The grey outline of a<br>checkbox. |
| **UI states** | How a control looks when **focused,**<br>**hovered, selected, checked,**<br>**pressed**. | Green outline when the<br>"MEAN" card is selected. |
| **Focus indicator** | The visible outline showing which<br>element has keyboard focus. | Green ring around the kebab<br>menu after pressing Tab. |
| **Graphical object** | An icon or part of a chart needed to<br>understand the content. | Delete (trash) icon, left/right<br>arrows. |
| **Image of text** | Text that's part of a picture instead<br>of real HTML text. | A flyer image saying<br>"Tuesday Tea Time!". |
| **Bookmarklet** | A bookmark that runs a small script<br>on the current page when clicked. | The **Text Spacing**<br>bookmarklet. |
| **Dismissible /**<br>**hoverable /**<br>**persistent** | The three rules for pop-up content<br>on hover/focus (1.4.13). | A tooltip closes with Esc,<br>stays when you move the<br>mouse onto it, and doesn't<br>vanish by itself. |

## 3. In-depth notes

### 3.0 Recap and how to approach each checkpoint \[00:00 – 01:38]

- Last session: the 4 axe flows, 1.1 and 1.2.

- **Always read the whole Testing Methodology** in the Deque checkpoint (axe Auditor) before testing. The presenter covers only the main focus of each one; edge cases and exceptions are listed there, and they stop you **logging invalid** **issues**.

- 1.3 Adaptable is skipped for now (it needs semantics knowledge). Starting with **1.4 Distinguishable**.

- For each checkpoint she shows the rule, then a real example on production.

The 1.4 checkpoints in the team sheet (WCAG 2.1 AA):

| Deque checkpoint | WCAG SC | Level | Threshold / rule |
| --- | --- | --- | --- |
| 1.4.1.a Color as<br>Information | 1.4.1 Use of<br>Color | A | Colour is never the *only* cue |
| 1.4.1.b Link Color<br>Contrast | 1.4.1 Use of<br>Color | A | Link vs surrounding text ≥ 3:1<br>**plus** a non-colour cue on<br>hover/focus |
| 1.4.2.a Audio Control | 1.4.2 Audio<br>Control | A | Auto-playing audio &gt; 3 s can<br>be paused/stopped/volume-<br>controlled |
| 1.4.3.a Color<br>Contrast (regular<br>text) | 1.4.3 Contrast<br>(Minimum) | AA | ≥ **4.5:1** |
| 1.4.3.b Color<br>Contrast (large text) | 1.4.3 Contrast<br>(Minimum) | AA | ≥ **3:1** |
| 1.4.4.a Resize (200<br>%) | 1.4.4 Resize Text | AA | Works at 200 % zoom |
| 1.4.5.a Images of<br>Text | 1.4.5 Images of<br>Text | AA | Use real text (logos excepted) |
| 1.4.10.a Reflow | 1.4.10 Reflow | AA | No 2-D scrolling at 320 px<br>wide |
| 1.4.11.a Non-Text<br>Contrast – Active UI<br>Components | 1.4.11 Non-text<br>Contrast | AA | Boundaries ≥ 3:1 |
| 1.4.11.b Non-Text<br>Contrast – States of<br>UI Components | 1.4.11 | AA | State indicators ≥ 3:1 |
| 1.4.11.c Non-Text<br>Contrast – Graphical<br>Objects | 1.4.11 | AA | Meaningful icons/graphics ≥<br>3:1 |
| 1.4.12.a Text Spacing | 1.4.12 Text<br>Spacing | AA | No loss with increased spacing |
| 1.4.13.a Content on<br>Hover or Focus | 1.4.13 | AA | Dismissible, hoverable,<br>persistent |

(1.4.6 Enhanced Contrast, 1.4.7, 1.4.8, 1.4.9 are **AAA** – out of scope.)

### 3.1 Color as Information – 1.4.1 (A) \[01:38 – 06:15\]

**Reality check (Deque):** *"If I print the page in black and white, I still have access to* *all information and functionality conveyed by colour."*

**Rule:** colour must not be the **only** way to show information, show an action, prompt a response, or tell elements apart.

**HackerRank example – the starred test.** On the Tests page you can "star" a test. Originally the only difference between a starred and an un-starred test was the

star's **colour** (light yellow vs grey). Deque logged "Color alone is used to convey info".

![HackerRank test list with star control](assets/session-02/s02-p06-img01.png)

> **AI image explanation (PDF page 6):** The test list shows a star icon beside a test and a Starred Tests tab. This is the interface used to examine whether a changed colour alone communicates a saved or selected state.

The star next to "Sample Full-stack Developer Hiring Test". Ask yourself: without colour, can I tell

starred from un-starred?

![Reported use-of-colour issue on star icons](assets/session-02/s02-p07-img01.png)

> **AI image explanation (PDF page 7):** An audit screenshot highlights the column of star icons with a red rectangle under the issue title “Color alone is used to convey info.” It illustrates a state distinction that needs an additional perceivable cue.

The original Deque issue: star state was shown only by colour. Every issue in the Deque dashboard has a screenshot, the element selector and a recommended fix – a good model for

your own reports.

The fix used: the yellow was changed to a darker **orange** so the starred star has **at least 3:1 contrast** against the un-starred one/its background. She verified it with CCA: **3.1:1 – passes**.

![Colour Contrast Analyser measuring white on orange](assets/session-02/s02-p08-img01.png)

> **AI image explanation (PDF page 8):** The analyser shows white foreground against orange #E97134 with a contrast ratio of about 3.1:1. Its results fail regular-text AA contrast, pass large-text AA, and pass the displayed non-text contrast check.

CCA comparing the orange star with white: 3.1:1. Notice the results panel – it fails 1.4.3 for regular

text (needs 4.5) but passes "1.4.11 Non-text Contrast (AA)" and large text (3:1).

![Colour Contrast Analyser measuring black on white](assets/session-02/s02-p08-img02.png)

> **AI image explanation (PDF page 8):** The analyser shows #000000 against #FFFFFF with a 21:1 ratio and green pass indicators. This supplies a high-contrast comparison to the orange example.

Using CCA's eyedropper (the pipette icon next to each colour field) to pick the star colour

directly from the screen.

Other fixes she mentioned: if you must keep the colour, add a non-colour cue – e.g. a **dark/bold outline** around the star.

> 💡 ⚠ **Note – senior view on this fix:** For 1.4.1 the most robust fix is a
>
> **difference in shape or text**, not only a darker colour: e.g. a **filled ★ vs** **outlined ☆**, plus an accessible name/state for screen readers ( `aria-` `pressed="true"` / "Starred"). The 3:1 rule comes from **WCAG technique** **G183**, which is officially meant for **links next to text**. A 3:1 brightness difference does help colour-blind users, but a shape change helps everyone and also fixes the screen-reader side (4.1.2).

**Typical 1.4.1 failures to look for:**

- Required form fields shown only in red; error fields shown only with a red border.

- Charts/legends that use colour only (no patterns or labels).

- Status shown only by a coloured dot (green = online).

- Selected tab/filter shown only by text colour.

**Numbering note from the video:** Deque adds ".a/.b" to the SC number, but in the market (VPATs, customer audits) we always refer to the first three numbers – **1.4.1**.

### 3.2 Link Color Contrast – 1.4.1 (A) \[06:15 – 07:50\]

When a link sits **inside a sentence/paragraph** and is shown only by colour (no underline), the link text colour must have ≥ **3:1 contrast with the surrounding text** colour.

How she collected colours: right-click → **Inspect**, then hover the element in the Elements panel – the hover tooltip shows **Color, Font, Background, Contrast**. Example link colour: **#204F80**.

![Inspecting a link’s accessible properties](assets/session-02/s02-p10-img01.png)

> **AI image explanation (PDF page 10):** Chrome’s inspection tooltip overlays a breadcrumb link on the Link Color Contrast checkpoint page. The tooltip reports its link role, accessible name, keyboard focusability, and contrast information.

The Inspect-mode tooltip gives the exact hex colour, font size/weight and even a contrast ratio –

faster than guessing with the eyedropper.

Then enter both hex values in CCA and check ≥ 3:1.

> 💡 ⚠ **Note – full requirement (G183):** a colour-only inline link passes only if
>
> **all three** are true: (1) link text vs surrounding text ≥ **3:1**; (2) **both** still have ≥ **4.5:1** with the background; (3) a **non-colour cue** (usually underline) appears on **hover and keyboard focus**. The simplest pass is to **underline links** in body text. Links in navigation menus, buttons, or lists of links aren't covered – it's clear from context that they're links.

### 3.3 Audio Control – 1.4.2 (A) \[07:56 – 08:34\]

If audio **plays automatically for more than 3 seconds**, the user must be able to **pause, stop, mute or adjust its volume** separately from the system volume. HackerRank rarely has this, but check video/landing pages. Screen-reader users suffer most: auto-playing sound drowns out their screen reader.

Test: load the page (and reload it) with sound on. If anything auto-plays &gt; 3 s, is there a control **at the start of the page**, reachable by keyboard? Best fix: don't

auto-play.

### 3.4 Color Contrast (regular & large text) – 1.4.3 (AA) \[08:34 – 10:40]

**First decide if the text is regular or large**, using Inspect (the tooltip shows the font size; she showed a 22 px heading = regular):

| Text type | Definition | Minimum contrast<br>(AA) |
| --- | --- | --- |
| Regular | &lt; 24 px normal, or &lt; 18.66 px bold | **4.5:1** |
| Large | ≥ 24 px (18 pt) normal, or ≥ 18.66 px (14 pt) **bold**<br>(font-weight ≥ 700) | **3:1** |

**Method shown:**

1. Inspect the text → copy its **color** hex (e.g. `#323332` ).

2. Use the CCA eyedropper on the **adjacent background** right behind the text.

3. Read the ratio; check the *1.4.3 Contrast (Minimum) (AA)* row.

![Deque contrast-testing methodology](assets/session-02/s02-p11-img01.png)

> **AI image explanation (PDF page 11):** The checkpoint guidance says axe can automatically check many HTML/CSS text contrasts, while image text, gradients, and non-default component states may require manual measurement. The left sidebar shows related contrast checkpoints and their statuses.

Deque's methodology: axe checks most text contrast automatically, but you must test manually

with CCA for text on images, text over gradients, and text in hover/focus states.

> 💡 💡 **Senior tips:**

> - axe reports `color-contrast` failures automatically, and "Needs review" for text over images/gradients – those need CCA.
>
> - **Exceptions (no requirement):** logos/brand names, **disabled** controls, purely decorative text, and text that's incidentally part of a photo.
>
> - **Not an exception:** placeholder text. The Deque FAQ shown at `[11:50]` confirms "placeholder text is considered text" and must meet 4.5:1.
>
> - In Chrome DevTools, click the colour square in **Styles** → the colour picker shows the **contrast ratio** with AA/AAA lines – drag to find a passing colour to suggest to developers.
>
> - Don't round: 4.49:1 **fails**.

### 3.5 Resize Text (200 %) – 1.4.4 (AA) \[10:40 – 12:23\]

**Method:** set browser zoom to **100 %**, then zoom to **200 %** (Chrome ⋮ menu → Zoom "+", or **Ctrl/Cmd and +** five times: 110, 125, 150, 175, 200).

![Browser zoom set to 200 percent](assets/session-02/s02-p12-img01.png)

> **AI image explanation (PDF page 12):** Chrome’s menu shows zoom at 200% while the Resize checkpoint page is enlarged. It demonstrates the browser control used to test that content remains readable and functional at twice its original size.

Chrome ⋮ → Zoom shows the current zoom level; set it to 200 % and retest the page.

![Resize checkpoint instructions](assets/session-02/s02-p13-img01.png)

> **AI image explanation (PDF page 13):** Deque’s Resize (200%) guidance describes checking content and functionality when browser zoom is increased. The methodology compares the normal view with a zoomed view rather than judging appearance alone.

At 200 % the content gets bigger, and nothing should be cut off, overlap, or stop working.

**Pass if** at 200 %:

- All text is readable – not **cut off, overlapping or hidden**.

- All **functionality** still works (buttons, menus, dialogs, forms).

- Layout adjusts (it can become the mobile layout – that's fine).

**Typical failures:** text in fixed-height boxes gets clipped; sticky headers cover half the screen; modal "Save" buttons go off-screen and can't be scrolled to; text in images doesn't scale.

### 3.6 Reflow – 1.4.10 (AA) \[12:23 – 15:47\]

Reflow goes further: on a **very narrow** screen, content must reflow into a single column so users **never have to scroll in two directions** to read it. This is what someone with low vision sees at **400 % zoom** on a 1280 px screen.

**Method shown (Deque's option 1, recommended as simplest):**

1. Open DevTools and **dock it to the right** (⋮ → Dock side → right).

2. Drag the divider until the size shown at the top-right of the page reads **320 ×** **256** (or use the Device toolbar, Ctrl/Cmd+Shift+M, and type the size).

3. At 100 % zoom, check all content and functionality.

Deque's other two options give the same CSS width: **640 × 512 at 200 %** or **1280** **× 1024 at 400 %**.

![Reflow checkpoint and viewport methodology](assets/session-02/s02-p14-img01.png)

> **AI image explanation (PDF page 14):** The reflow guidance lists equivalent viewport and zoom combinations for testing a narrow effective width. DevTools is docked below, supporting the demonstration of resizing and zooming the page.

The Reflow methodology and DevTools docked to the right – drag the panel until the viewport

size reaches the target.

**Vinuthana's question:** "Should reflow allow only one-direction scrolling?" **Yes.** At the target size, the user should scroll **only one way at a time** (vertical for normal pages). **Exceptions** where 2-D scrolling is allowed: **data tables, maps, diagrams,** **video games, presentations, code editors** – content whose meaning depends on its 2-D layout. Even then, the rest of the page must reflow.

> 💡 ⚠ **Note:** WCAG's actual numbers are **320 CSS px width** (for vertically-
>
> scrolling content) and **256 CSS px height** (for content that scrolls horizontally, e.g. vertical text). Deque tests both at once with a 320 × 256 viewport. The sticky header/footer problem is common at 256 px height: if they take most of the screen, content becomes unusable → fail.

**What to check at 320 px:** no horizontal scrollbar; no text cut off; menus collapse into a working "hamburger"; dialogs fit and scroll; forms usable; nothing overlaps; no content lost (hidden content must be reachable).

### 3.7 Non-text Contrast – Active UI Components – 1.4.11 (AA) \[15:47

`– 19:12]` Text contrast is about text; **non-text contrast** is about the **visual parts that** **identify a control**.

**Method:**

1. For each interactive component, find its **visual boundary** – the line/edge that shows "here is a control" (checkbox border, input border, toggle track).

2. Compare that boundary colour with the **adjacent** background colour → must be ≥ **3:1**.

**HackerRank example – checkboxes in the test-case table.** Deque found the grey checkbox border vs white background was **1.6:1** – fail.

![Low-contrast active controls in a test-case table](assets/session-02/s02-p15-img01.png)

> **AI image explanation (PDF page 15):** An audit screenshot outlines a column of faint checkboxes under “Active user interface component lacks 3 to 1 contrast ratio.” The example concerns the visibility of control boundaries against adjacent colours.

Light-grey checkbox borders on white were only 1.6:1 – users with low vision can't see where the

checkboxes are.

Second example: a **"Save question" green button** – the hit area is the green block; compare the green with white.

> 💡 ⚠ **Note:** A button **with a visible text label** doesn't need a 3:1 boundary –
>
> the text itself identifies it (and the text must meet 1.4.3). The boundary rule matters when the **shape is the only thing** that shows the control

> exists: empty checkboxes/radios, text inputs, toggles, sliders, icon-only buttons. If a text input has no border at all and only a light background, that's a typical 1.4.11 fail.

### 3.8 Non-text Contrast – States of UI Components – 1.4.11 (AA)

`[19:12 – 25:25]` The visual indicator of each **state** must also be ≥ 3:1: **focused, selected, checked,** **pressed, hovered**.

**Example 1 – focus state.** Tabbing on the Candidates page, the focus ring on the ⋮ **(three-dot) menu** was a green that measured **2.9:1** against the background → fail (after the fix Deque closed the issue).

![Reported low-contrast focus indicator](assets/session-02/s02-p16-img01.png)

> **AI image explanation (PDF page 16):** A red annotation points to the focus outline around an icon in the Candidates interface. The issue title identifies insufficient focus-indicator colour contrast.

Focus ring on the kebab icon was 2.9:1 – 2.9 is not 3, so it fails.

**Which background do you compare with?** Always the **outer adjacent** colour (the page colour around the ring), **not** the inside of the component.

**Example 2 – selected state.** In the project-question flow, "Select Environment" cards: the selected card (**MEAN**) is shown with a green outline/fill. Green vs white = **1.9:1** → fail.

![Selected environment state with insufficient contrast](assets/session-02/s02-p17-img01.png)

> **AI image explanation (PDF page 17):** A red rectangle highlights the pale green selected MEAN environment option. The report identifies a state of an active component that lacks the required 3:1 contrast distinction.

Compare the selected (green) card with an unselected one: the green is the state indicator and

must be 3:1 against white.

**Example 3 – hover state, and how to capture its colour.** Hover colours disappear when you move the mouse to the eyedropper. Use DevTools **forced states**:

1. Inspect the element.

2. In **Styles**, click **:hov** → tick **:hover** (also :focus, :focus-visible, :active, :focus- within). The panel also has the "Emulate a focused page" checkbox from Session 1.

3. The element is now stuck in that state – read the colour from Styles or pick it with CCA.

4. Toggle the checkbox off/on to see which colour actually changes.

![Forcing a hover state in DevTools](assets/session-02/s02-p18-img01.png)

> **AI image explanation (PDF page 18):** The Styles panel’s “Force element state” section has :hover selected for an inspected control. This holds the component in its hover appearance so its colours can be checked.

The `:hov` panel in Styles forces an element into hover/focus/active so you can measure that

state's colours.

![Inspecting state controls and component styling](assets/session-02/s02-p18-img02.png)

> **AI image explanation (PDF page 18):** The inspected element’s CSS and pseudo-state controls are visible beside the Non-Text Contrast checkpoint. The screenshot shows where to expose and examine component states rather than measuring only the default appearance.

Toggle the state on and off to identify the exact colour that represents it.

> 💡 ⚠ **Note – which states are really required?** WCAG's *Understanding*
>
> *1.4.11* says the indicators users **need** to identify a state (focus, checked, selected, pressed/on-off) must be 3:1. A **hover** effect is usually *extra*

> feedback, and WCAG doesn't require hover styles to meet 3:1 unless the hover is the only thing showing something. Deque's checklist includes hover, so follow the team convention, but rate a hover-only issue lower severity. Focus visibility is also covered by **2.4.7 Focus Visible (AA)**, coming in the keyboard session.

### 3.9 Non-text Contrast – Graphical Objects – 1.4.11 (AA) \[25:25 – 26:35]

Icons and graphics needed to understand the content – **delete, arrows, edit, info** **icons, chart lines and segments** – must be ≥ **3:1** with what's next to them. Deque logged HackerRank icons (e.g. light grey trash/arrow icons) below 3:1.

![Audit report for a low-contrast sort icon](assets/session-02/s02-p19-img01.png)

> **AI image explanation (PDF page 19):** The issue description identifies up/down table-sort arrows and records their colours, contrast measurement, and remediation advice. It demonstrates how to document a graphical object whose important parts are difficult to distinguish.

Deque issue text: icon colour, adjacent background, measured ratio and the 3:1 requirement –

copy this structure in your own bug reports.

**Quick rule from the presenter:** everything is **3:1** – non-text components, states, graphics and large text – **except regular text, which is 4.5:1**.

Exceptions: decorative icons, logos, inactive/disabled controls, and graphics where the information is also given in text next to them.

### 3.10 Images of Text – 1.4.5 (AA) \[26:35 – 28:29\]

An **image of text** is text baked into a picture (JPG/PNG) instead of real HTML text. Example from the WAI tutorial: a "**Tuesday Tea Time!**" flyer – everything (title, time, details) is an image. The same design could be built with HTML + CSS.

![Flyer used as an image-of-text example](assets/session-02/s02-p20-img01.png)

> **AI image explanation (PDF page 20):** A “Tuesday Tea Time!” event flyer embeds its information within an image. The page below lists problems including low contrast, small text, and information unavailable when images cannot be seen or loaded.

Problems with images of text: they blur when zoomed, can't be recoloured or re-spaced by users, can't be translated or searched, and screen readers need alt text to read them.

**Rule:** if the same look can be made with real text, use **real text**. **Exceptions:** **logos/brand names** (e.g. the HackerRank or Goldman Sachs logo) and text where the specific look is **essential** (a font sample, a screenshot of text that's the actual subject).

**How to test:** look for text that doesn't select with the mouse, blurs when zoomed to 200 %+, or doesn't change with text spacing. Inspect it – if it's an `<img>` / `background-image` , it's an image of text. Also check it has alt text with the **same words** (1.1.1).

### 3.11 Text Spacing – 1.4.12 (AA) \[28:29 – 30:11\]

Some users (low vision, dyslexia) override spacing with their own styles. Content must still work when spacing is increased to:

- **Line height** 1.5 × font size

- **Paragraph spacing** 2 × font size

- **Letter spacing** 0.12 × font size

- **Word spacing** 0.16 × font size

**Tool:** the **Text Spacing bookmarklet** (steps in **80 Tools - Install & Usage Guide**, section 4). Drag it onto the bookmarks bar, then click it on any page. She demonstrated it on a mail page: after clicking, the spacing between letters/lines visibly increased; refreshing the page undoes it.

> 💡 ⚠ **Note – what is actually pass/fail:** the presenter said "check that
>
> every text gets the increased space". That's half of it. The real pass criterion is: **after applying the spacing, no content or function is lost** – no text **clipped** inside fixed-height buttons/badges, no **overlapping**, nothing **hidden** behind other elements, truncated labels must still be readable. Text that *doesn't* change is a smaller problem (it usually means the text is an image of text or uses `!important` inline styles). Test every page *and* its open dropdowns, tooltips and modals.

### 3.12 Content on Hover or Focus – 1.4.13 (AA) \[30:11 – 32:37\]

Applies to extra content that **appears on mouse hover or keyboard focus**: tooltips, hover menus, dropdowns that open on focus, custom popovers.

![Content on Hover or Focus checkpoint](assets/session-02/s02-p22-img01.png)

> **AI image explanation (PDF page 22):** Deque’s guidance describes additional content triggered by hover or keyboard focus. The methodology calls for checking that applicable content is dismissible, hoverable, and persistent.

Deque's 1.4.13 checkpoint: the three conditions are Dismissible, Hoverable and Persistent.

What the presenter emphasised:

1. **Dismissible:** you can close the popup **without moving focus/mouse**, usually with **Esc**, and without a keyboard trap.

2. When focus or the mouse **leaves** the trigger, the popup should close.

3. Options inside the popup must be **keyboard accessible**.

> 💡 ⚠ **Note – the exact WCAG conditions:**
>
> - **Dismissible:** a way to dismiss it **without moving pointer or focus** (Esc is standard) – unless it's an error message or doesn't cover other content.
>
> - **Hoverable:** if it appears on hover, the user can **move the mouse** **over the popup** without it disappearing (screen-magnifier users need this).
>
> - **Persistent:** it stays visible until the user dismisses it, moves hover/focus away, or the info becomes invalid – **no timeout**.

> Point 3 above (keyboard access to options) is really **2.1.1 Keyboard (A)**, and "it must also appear on keyboard focus, not only mouse hover" is 2.1.1 too. Native `title` tooltips are browser-controlled and are exempt.

**How to test:** hover each tooltip/menu → press **Esc** (does it close while the mouse stays?) → hover again and slowly move the mouse onto the popup (does it stay?) → wait 30 s (does it vanish?) → Tab to the trigger with the keyboard (does it appear? can Esc close it?).

### 3.13 Wrap-up \[32:37 – 34:36\]

No questions. Next: **keyboard navigation** – "about 70 % of accessibility bugs" are found there; it will get a full, longer session with a worked example.

## 4. Tools shown in this session

> 💡 🔧 Full install & usage instructions are in 🧰 80 · Tools: Install & Usage
>
> Guide. Below are the short steps as used in this session.

### 4.1 Colour Contrast Analyser (CCA) – shown in video

**What:** free desktop app by TPGi (Vispero) for measuring contrast of any two colours on screen.

**Install (general):** [https://www.tpgi.com/color-contrast-checker/](<https://www.tpgi.com/color-contrast-checker/>) → download for **Windows** (.exe/.msi) or **macOS** (.dmg → drag to Applications). On macOS give it **Screen Recording** permission (System Settings → Privacy & Security), or the eyedropper only sees black.

**Use as in video:**

1. Open CCA (keep it always on top). *(video)*

2. **Foreground colour:** click the **pipette** icon and click the text/icon/border on screen – or paste a hex code from DevTools (e.g. `204F80` ). *(video)*

3. **Background colour:** pipette the **adjacent outer** background. *(video)*

4. Read the **Contrast ratio** and the **WCAG 2.1 results** rows: 1.4.3 (regular / large text), 1.4.6 (AAA), **1.4.11 Non-text Contrast (UI components and graphical** **objects)**. *(video)*

5. *(general)* Use the zoom/pixel picker for thin borders; anti-aliasing makes the edge pixels lighter – pick the solid centre of the line.

### 4.2 Chrome DevTools – shown in video

- **Inspect tooltip** (Ctrl/Cmd+Shift+C, then hover): colour, font size, background, contrast. *(video)*

- **Styles** → **:hov**: force `:hover` , `:focus` , `:focus-visible` , `:active` . *(video)*

- **Dock to the right** + drag to resize viewport for Reflow (size appears top-right). *(video)*

- *(general)***Device toolbar** (Ctrl/Cmd+Shift+M) → Responsive → type **320 ×** **256**.

- *(general)* Styles colour picker → contrast ratio with AA/AAA guide lines.

- *(general)***Rendering** → **Emulate vision deficiencies** (protanopia, deuteranopia, achromatopsia…) – fast way to check 1.4.1.

### 4.3 Browser zoom – shown in video

⋮ → Zoom +/-, or **Ctrl/Cmd and +/-**, **Ctrl/Cmd+0** to reset.

### 4.4 Text Spacing bookmarklet – shown in video

Source: [https://www.html5accessibility.com/tests/tsbookmarklet.html](<https://www.html5accessibility.com/tests/tsbookmarklet.html>). Drag the link to the bookmarks bar (Ctrl/Cmd+Shift+B shows it), open the page under test, click the bookmark, refresh to undo.

### 4.5 axe DevTools / axe Auditor – referenced

axe catches most text-contrast failures automatically ( `color-contrast` rule). axe Auditor holds the checkpoint descriptions and Deque's logged issues (with screenshots and hex codes).

### 4.6 Mentioned / useful extras (general)

- WebAIM Contrast Checker (web): [https://webaim.org/resources/contrastchecker/](<https://webaim.org/resources/contrastchecker/>)

- WCAG Understanding docs: [Use of Color](<https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html>), [Contrast (Minimum)](<https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html>), [Reflow](<https://www.w3.org/WAI/WCAG21/Understanding/reflow.html>), [Non-](<https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html>) [text Contrast](<https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html>), [Text Spacing](<https://www.w3.org/WAI/WCAG21/Understanding/text-spacing.html>), [Content on Hover or Focus](<https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html>)

## 5. How to test it yourself – step-by-step checklist

**Before you start:** CCA installed, Text Spacing bookmarklet on the bookmarks bar, axe DevTools scan done (Session 1 flows).

**1.4.1 Use of Color**

Turn on DevTools → Rendering → *Emulate vision deficiencies: Achromatopsia* (greyscale). Is any information lost? (status, required fields, errors, selected items, chart series, stars/favourites)

Inline links in paragraphs: underlined? If not, link vs text ≥ 3:1 **and** underline on hover/focus?

**1.4.2 Audio Control**

Reload pages with sound on. Auto-play &gt; 3 s → is there an accessible pause/stop/mute?

**1.4.3 Contrast**

Run axe; review all `color-contrast` failures and "needs review".

With CCA, check: placeholder text, text on images/gradients, disabled-looking but active text, text in hover/focus/selected states, toast messages, tooltips, badges.

Decide regular vs large using Inspect (size + weight).

**1.4.4 Resize** – \[ \] Zoom 200 %: nothing clipped/overlapping; all functions work (open menus, modals, forms).

**1.4.10 Reflow** – \[ \] Viewport 320 × 256 (or 1280 px at 400 %): only vertical scroll; all content and functions available; tables/maps/code editors excepted.

**1.4.11 Non-text Contrast**

Borders of inputs, checkboxes, radios, toggles, sliders ≥ 3:1.

Focus ring ≥ 3:1 against the outer background (Tab through the page).

Selected/checked/pressed indicators ≥ 3:1 (compare selected vs unselected).

Hover states (use `:hov` ) – team convention.

Meaningful icons & chart elements ≥ 3:1.

**1.4.5 Images of Text** – \[ \] Find text inside images (not selectable, blurry at zoom); logos excepted.

**1.4.12 Text Spacing** – \[ \] Click the bookmarklet; check every page *and* open state: no clipping, overlap or hidden text.

**1.4.13 Content on Hover/Focus** – \[ \] For every tooltip/popover/hover menu: Esc closes it; can hover onto it; doesn't time out; appears on keyboard focus too.

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Starred/favourite<br>state shown only by<br>colour | 1.4.1 (A) | Serious | `[A11y][1.4.1] Starred state`<br>`of tests on Tests page is`<br>`conveyed by colour only` |
| Required fields<br>marked only in red | 1.4.1 (A) | Serious | `[A11y][1.4.1] Required`<br>`fields in Create Test form`<br>`identified only by red label`<br>`colour` |
| Inline link not<br>underlined, 1.8:1 vs<br>body text | 1.4.1 (A) | Moderate | `[A11y][1.4.1] "Learn more"`<br>`link in Settings paragraph`<br>`distinguishable by colour`<br>`only (1.8:1)` |
| Auto-playing promo<br>video with sound, no<br>pause | 1.4.2 (A) | Critical | `[A11y][1.4.2] Home promo`<br>`video autoplays audio > 3 s`<br>`with no pause/mute control` |
| Grey helper text 3.2:1 | 1.4.3 (AA) | Serious | `[A11y][1.4.3] Helper text`<br>`under Email field has 3.2:1`<br>`contrast (#9B9B9B on`<br>`#FFFFFF), needs 4.5:1` |
| Placeholder text low<br>contrast | 1.4.3 (AA) | Moderate | `[A11y][1.4.3] Search`<br>`placeholder "Search`<br>`candidate" has 2.6:1`<br>`contrast` |
| Text clipped at 200 %<br>zoom | 1.4.4 (AA) | Serious | `[A11y][1.4.4] Interview card`<br>`titles truncated without`<br>`access to full text at 200%`<br>`zoom` |
| Horizontal scroll at<br>320 px | 1.4.10 (AA) | Serious | `[A11y][1.4.10] Candidates`<br>`page requires horizontal`<br>`scrolling at 320px width`<br>`(non-table content)` |
| Modal "Save" button<br>off-screen at 320 ×<br>256 | 1.4.10 (AA) | Critical | `[A11y][1.4.10] Save button`<br>`of Invite dialog not`<br>`reachable at 320×256`<br>`viewport` |
| Checkbox border<br>1.6:1 | 1.4.11 (AA) | Serious | `[A11y][1.4.11] Test-case`<br>`table checkboxes have 1.6:1`<br>`border contrast (#D3D3D3 on`<br>`#FFFFFF)` |
| Focus ring 2.9:1 | 1.4.11 / 2.4.7<br>(AA) | Serious | `[A11y][1.4.11] Focus`<br>`indicator on Candidates`<br>`kebab menu has 2.9:1`<br>`contrast` |
| Selected card 1.9:1 | 1.4.11 (AA) | Serious | `[A11y][1.4.11] Selected`<br>`environment card (MEAN)`<br>`indicated with 1.9:1 green` |
| Icon 2.1:1 | 1.4.11 (AA) | Moderate | `[A11y][1.4.11] Delete icon`<br>`in Test Cases table has`<br>`2.1:1 contrast` |
| Banner text is an<br>image | 1.4.5 (AA) | Moderate | `[A11y][1.4.5] "Hiring`<br>`Summit" banner text rendered`<br>`as image instead of HTML`<br>`text` |
| Button labels clipped<br>with text spacing | 1.4.12 (AA) | Serious | `[A11y][1.4.12] "Create`<br>`Interview" button text`<br>`clipped when text spacing is`<br>`applied` |
| Tooltip can't be<br>dismissed with Esc | 1.4.13 (AA) | Moderate | `[A11y][1.4.13] Info tooltip`<br>`on Account Quota cannot be`<br>`dismissed with Esc` |
| Tooltip disappears<br>when mouse moves<br>onto it | 1.4.13 (AA) | Moderate | `[A11y][1.4.13] Score`<br>`breakdown tooltip closes`<br>`when pointer moves over it` |

**Contrast bug report template:**

```
Title: [A11y][1.4.11] <component/state> has <ratio>:1 contras
t on <page>
Page / URL:
Checkpoint: 1.4.11.b Non-Text Contrast – States of UI Compone
nts   SC 1.4.11 (AA)
Steps: 1. Open <page>  2. Press Tab until <element> is focuse
d
Measured: Foreground #2DD657 (focus ring) vs adjacent backgro
und #FFFFFF = 1.9:1 (CCA)
Expected: ≥ 3:1
Screenshot: <with the element boxed>
Suggested fix: use #1E8E3E (3.6:1) or add a 2px dark outline
Severity: Serious
```

## 7. Interview / revision questions

1. **What contrast ratios does WCAG 2.1 AA require?** Regular text 4.5:1; large text 3:1; UI components, states and meaningful graphics 3:1.

2. **What counts as large text?** ≥ 24 px (18 pt) normal, or ≥ 18.66 px (14 pt) bold.

3. **A link in a paragraph is blue, not underlined. When does it pass 1.4.1?** Link vs surrounding text ≥ 3:1, both ≥ 4.5:1 against the background, and an underline/other cue on hover and focus. Easiest fix: underline it.

4. **Difference between 1.4.4 Resize and 1.4.10 Reflow?** 1.4.4: text works at 200 % zoom. 1.4.10: at 320 CSS px width (= 400 % zoom on 1280 px), content fits in one column with no 2-D scrolling.

5. **When is two-direction scrolling allowed under Reflow?** Data tables, maps, diagrams, games, presentations, toolbars/editors that need 2-D layout.

6. **How do you capture the colour of a hover state?** DevTools Styles → `:hov` → force `:hover` , then read the colour or pick it with CCA.

7. **Which background do you compare a focus ring with?** The adjacent **outer** background colour.

8. **What are the three conditions of 1.4.13?** Dismissible, hoverable, persistent.

9. **What text-spacing values does 1.4.12 test, and what is the fail condition?** Line height 1.5, paragraph spacing 2, letter spacing 0.12, word spacing 0.16 × font size – fail if content or function is lost (clipped, overlapping, hidden).

10. **Are logos subject to contrast and images-of-text rules?** No – logos/brand

names are exempt from 1.4.3, 1.4.5 and 1.4.11.

## 8. 🧪 Hands-on task

**Objective:** Do a complete 1.4 Distinguishable audit on two pages and log measured contrast bugs.

**Sites:**

- **W3C BAD – Before** (deliberately inaccessible): [https://www.w3.org/WAI/demos/bad/before/home.html](<https://www.w3.org/WAI/demos/bad/before/home.html>) – compare with **After**: [https://www.w3.org/WAI/demos/bad/after/home.html](<https://www.w3.org/WAI/demos/bad/after/home.html>)

- **Inaccessible website demo**: [https://inaccessible-website.netlify.app/](<https://inaccessible-website.netlify.app/>)

- **Real site:** [https://www.flipkart.com/](<https://www.flipkart.com/>) (product listing page) or [https://www.naukri.com/](<https://www.naukri.com/>)

- **Hover/focus content (good example):** APG combobox – [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>)

**Tools:** CCA, Chrome DevTools (Inspect tooltip, `:hov` , Device toolbar, Rendering → Emulate vision deficiencies), Text Spacing bookmarklet, axe DevTools.

**Steps:**

1. **axe first:** run a Full Page Scan on BAD Before; list all `color-contrast` findings.

2. **Manual contrast:** pick 10 text samples axe did *not* flag (text on images, placeholder text, hover/focus states) and measure them with CCA. Record *Element | FG hex | BG hex | Ratio | Size/weight | Regular/Large | Pass/Fail*.

3. **Use of colour:** apply *Achromatopsia* in Rendering; note anything that stops making sense. Check inline links.

4. **Non-text:** Tab through the page; measure the focus ring, input borders, checkbox borders and 3 icons.

5. **Resize:** 200 % zoom – note clipped/overlapping content.

6. **Reflow:** 320 × 256 viewport – does anything need horizontal scrolling? Is the nav usable?

7. **Text spacing:** click the bookmarklet – screenshot any clipped/overlapping text.

8. **Hover/focus:** on Flipkart or Naukri, hover the main menu/tooltips and run the Esc / hoverable / persistent checks. Compare with the APG combobox.

9. Repeat steps 2–7 quickly on BAD **After** to see what "fixed" looks like.

**Expected-finding hints:** BAD Before has low-contrast grey text and links shown only by colour; images of text in the header/banners; fixed-size boxes that clip with spacing. Real e-commerce sites often have light-grey placeholder text, low- contrast "strike-through" prices, and mega-menus that open on hover but can't be dismissed with Esc.

**Deliverable:** (a) the contrast measurement table (≥ 10 rows); (b) a summary table for 1.4.1–1.4.13 with Pass / Fail / N/A per page; (c) at least **8 bugs** in the template above, each with measured hex values and ratio.

**Time estimate:** 2.5–3 hours.

✅ **You are done when…**

- Every contrast bug has two hex codes, a measured ratio and the correct threshold (4.5 or 3).

- You can show one 1.4.1 failure that greyscale emulation revealed.

- You have screenshots for zoom 200 %, 320 px reflow and text spacing.

- You tested at least one tooltip/menu for all three 1.4.13 conditions.

## 9. Key takeaways

- Read the whole **Testing Methodology** for each checkpoint to avoid invalid bugs.

- **Colour alone** must never carry meaning – add a shape, text, underline or pattern (1.4.1).

- Numbers to remember: **4.5:1** regular text, **3:1** large text, UI boundaries, states and icons; large = 24 px or 18.66 px bold.

- Measure with **CCA** (eyedropper) and **DevTools** (Inspect tooltip, `:hov` forced states); compare with the **outer adjacent** colour.

- **Resize** = 200 % zoom with nothing lost; **Reflow** = 320 px wide with one- direction scrolling (tables/maps excepted).

- **Text spacing** fails when content gets clipped/overlapped, not just when spacing doesn't change.

- Hover/focus pop-ups must be **dismissible (Esc), hoverable and persistent**.

- Next up: keyboard navigation, the source of most accessibility bugs.

## Links preserved from PDF

- <https://app.notion.com/p/Session-01-Foundations-axe-DevTools-Scans-Text-Alternatives-1-1-Time-based-Media-1-2-409a50e0dca381f4bfb5caf0a7ff5b1e?pvs=21>
