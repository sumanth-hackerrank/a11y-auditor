<!-- Converted from: Session 12 – Keeping Dropdowns Open for axe Partia 409a50e0dca381929813f41cbe198d1b.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 12 – Keeping Dropdowns Open for axe Partial Scans ("Emulate a focused page")

> 💡 🎯 **What you will learn:**
>
> - Why dropdowns, menus and popovers **close by themselves** when you try to scan them with axe DevTools
>
> - The exact Chrome DevTools path ⋮ → **More tools** → **Rendering** → **"Emulate a focused page"** and how to use it with a **partial scan**
>
> - The extra step for components inside an **iframe**: open the iframe's `src` in a new tab, then apply the same setting
>
> - Backup techniques (debugger freeze, forcing states) and what to check manually on such "disappearing" components
>
> 🎥 Source: `A11ySession12.mp4` · Duration 1:55 · Presenter: Sathwika (short screen recording, no discussion)

> 💡 📚 **Related pages:** axe DevTools and Chrome DevTools install steps are
>
> in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). Partial scans and hidden components were covered in 🎓 Session 08 – axe DevTools Hands-on: Full-Page & Partial-Page Scans, Exports and the Coverage Sheet and **Session 10**. The iframe part started in **Session 11**. New terms are explained in 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>).

## 1. Session summary

Several testers reported that when they tried to run an axe DevTools **partial scan** on an open dropdown, the dropdown **closed automatically**: the moment they clicked Inspect, the axe panel or the Mouse Selection toggle, it disappeared. In this two-minute recording Sathwika shows the fix on the HackerRank **Interviews** page. Open Chrome DevTools, click the **three dots (**⋮**)** → **More tools** → **Rendering**, scroll down and enable **"Emulate a focused page"**. If it already looks enabled, uncheck and re-check it. Then open the dropdown. It now **stays open** while you interact with DevTools, so you can choose **Partial page scan** → **Mouse** **Selection ON**, highlight the open dropdown and **Scan**. For components inside an **iframe** (such as the IDE on the *Create Front-end Developer Question* page), first find the `<iframe>` element, **open its source URL in a new tab**, and then repeat the same Rendering steps there.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **Chrome DevTools** | The developer tools built into Chrome ( `Cmd +`<br>`Option + I` on Mac, `Ctrl + Shift + I` / `F12`<br>on Windows). | Elements, Console,<br>Rendering, axe<br>DevTools tabs |
| **Rendering panel /**<br>**drawer tab** | A DevTools tool (opened from *More tools*) with<br>switches that change how the page is drawn<br>or behaves: paint flashing, emulate vision<br>deficiencies, prefers-color-scheme, **Emulate**<br>**a focused page**. | Opens as a tab next to<br>*Console* in the bottom<br>drawer |
| **Emulate a**<br>**focused page** | A Rendering option: "*Keep page focused.*<br>*Commonly used for debugging disappearing*<br>*elements.*" The page keeps behaving as if it<br>has focus even while you click inside<br>DevTools. | Keeps the "Created<br>in" dropdown open<br>while you scan |
| **Focus / blur** | *Focus*: the element (or page) that receives<br>keyboard input. *Blur*: losing focus. Many<br>components close on blur. | Clicking DevTools<br>blurs the page, so the<br>menu closes |
| **Partial page scan** | axe DevTools mode that tests only a selected<br>element or region ("Select component"). | Scanning only the<br>open dropdown list |
| **Mouse Selection** | The axe partial-scan toggle that lets you pick<br>the element to scan by hovering and clicking<br>on the page. | Mouse Selection: ON<br>→ click the dropdown<br>list |
| **iframe source**<br>**URL (** `src` **)** | The URL of the document shown inside an<br>`<iframe>` . Opening it directly turns the<br>framed content into a normal page. | The IDE iframe on<br>Create Front-end<br>Developer Question |

## 3. In-depth notes

### 3.1 The problem \[00:00\]–\[00:33\]

- You want a **partial scan** of a hidden component, for example the **Created in** dropdown on *Interviews*.

- You open the dropdown, then click **Inspect**, the **axe DevTools** tab or the **Mouse Selection** toggle, and the dropdown **closes**. There is nothing left to select.

**Why it happens:** clicking anywhere in DevTools moves focus out of the web page. The page gets a `blur` event and `document.hasFocus()` becomes `false` . Custom dropdowns (React-Select, MUI and similar) are built to close when they lose focus, just as they would if a user clicked elsewhere on the page.

### 3.2 The fix: Rendering → Emulate a focused page \[00:33\]– [01:19] Exact steps as shown in the video:

1. Open **Chrome DevTools** on the page.

2. Click the **three vertical dots (**⋮**)** at the top-right of DevTools (*Customize and* *control DevTools*).

3. Choose **More tools** → **Rendering**. A **Rendering** tab opens in the bottom drawer.

4. **Scroll down** to **"Emulate a focused page"** and make sure it is **enabled**. Tip from the video: if it is already ticked, **uncheck it and check it again** so it takes effect.

5. Open the dropdown, menu item or modal you want to test. It now **stays open**.

6. Go to the **axe DevTools** tab → **Partial page scan** → turn **Mouse Selection ON** → hover and click the open dropdown → **Scan**.

![DevTools menu during a dropdown partial scan](assets/session-12/s12-p04-img01.png)

> **AI image explanation (PDF page 4):** The Show menu is expanded while axe’s Select component screen and the DevTools menu are open. It shows the setup for finding Chrome’s additional tools without losing the component state.

Step 2–3: the DevTools ⋮ menu → More tools → Rendering.

![Emulate a focused page checkbox enabled](assets/session-12/s12-p05-img01.png)

> **AI image explanation (PDF page 5):** A close view of Chrome’s Rendering panel shows “Emulate a focused page” checked. Its help text says it keeps the page focused and is commonly used for debugging disappearing elements.

Step 4: the "Emulate a focused page" checkbox. Its own description, "debugging disappearing

elements", is exactly this problem.

![Rendering drawer beside axe component selection](assets/session-12/s12-p05-img02.png)

> **AI image explanation (PDF page 5):** The Rendering panel is open alongside axe’s selection interface. This arrangement allows focus emulation to be configured while preparing a partial-page scan.

The whole path in motion: ⋮ → More tools → Rendering → scroll → Emulate a focused page.

![Open dropdown retained while selecting a scan target](assets/session-12/s12-p06-img01.png)

> **AI image explanation (PDF page 6):** The Show menu remains open above axe’s component selector, with focus emulation checked in the Rendering drawer. Mouse Selection is off and no element is selected, so the target still needs to be chosen.

Step 5: with the setting on, the dropdown stays open even while you toggle Mouse Selection in

the axe panel.

![Zero-issue result with dropdown still visible](assets/session-12/s12-p06-img02.png)

> **AI image explanation (PDF page 6):** The expanded menu remains on the page while axe reports zero total issues and focus emulation stays enabled. This demonstrates completing the scan without the dropdown disappearing.

Step 6: the partial scan of just the open dropdown, in this case 0 issues. Paste this result into

your report as the hidden-component scan.

### 3.3 Components inside an iframe \[01:19\]–\[01:47\]

For iframes (e.g. the code IDE on **Create Front-end Developer Question**), add one step first:

1. In DevTools **Elements**, find the `<iframe>` element (search `iframe` ).

2. **Open its source URL (** `src` **) in a new tab.**

3. In that tab repeat ⋮ → **More tools** → **Rendering** → **Emulate a focused page**, open the component and run the partial scan.

![Embedded editor iframe inspected](assets/session-12/s12-p07-img01.png)

> **AI image explanation (PDF page 7):** The question-creation page’s editor frame is highlighted, and its iframe markup and nested document are visible in Elements. It links the dropdown workaround with the separate procedure for embedded content.

Find the IDE `<iframe>` in Elements. The highlight confirms it is the region you want; then open its

`src` in a new tab.

![Standalone editor page with menu expanded](assets/session-12/s12-p08-img01.png)

> **AI image explanation (PDF page 8):** The editor is opened directly at its own URL and its application menu is expanded. It can now be scanned as its own document, including menu states that were difficult to inspect within the parent page.

The IDE as a standalone page. Here you can apply "Emulate a focused page" and scan its menus

directly.

### 3.4 Senior-tester additions

> 💡 💡 **Important habits around this trick**
>
> - **Turn it off when you're done.** "Emulate a focused page" stays enabled for that DevTools session and can hide real **focus bugs**: a component that *should* close on blur may look fine. Never judge focus behaviour or **2.4.7 Focus Visible** with it on.
>
> - **Equivalent shortcut:** `Cmd/Ctrl + Shift + P` (Command Menu) → type "focused" → *Emulate a focused page*. It's faster than the menu once you know it.
>
> - **If it still closes:** some components close on `mouseleave` or `pointerdown` elsewhere, not on blur. Then use the **debugger freeze**: Console → `setTimeout(() => { debugger; }, 3000)` → Enter → open the dropdown within 3 seconds. Script execution pauses with the UI frozen and you

> can inspect it. (axe can't run while paused, so resume and scan quickly, or use this for inspection only.)
>
> - **Hover-only content** (tooltips) can be kept visible with Elements → select the node → `:hov` → force `:hover` / `:focus` .
>
> - **The scan isn't the whole test.** For every dropdown/menu you keep open, also check manually: it opens with **Enter/Space/Alt+↓**, options move with **arrows**, **Esc** closes it and returns focus to the trigger, the trigger announces **expanded/collapsed** ( `aria-expanded` ), and the selected option is announced. Patterns: [ARIA APG](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [Combobox](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) and [Menu Button](<https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/>).
>
> - **Reference:** Chrome docs on [Rendering tab effects](<https://developer.chrome.com/docs/devtools/rendering/apply-effects>).

## 4. Tools shown in this session

> 💡 🔧 Install details: 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>). 🎥 = in the video,
>
> 📘 = general.

| Tool | Where | How |
| --- | --- | --- |
| **Chrome DevTools**<br>**– Rendering** | `[00:33]–`<br>`[00:55]` | 🎥 ⋮ → More tools → **Rendering** → scroll → tick<br>**Emulate a focused page** (uncheck/recheck if<br>needed). 📘 Or Command Menu `Cmd/Ctrl+Shift+P`<br>→ "Emulate a focused page". Built into Chrome and<br>Edge; nothing to install. |
| **axe DevTools –**<br>**Partial page scan** | `[01:02]–`<br>`[01:19]` | 🎥 axe DevTools tab → *Partial page scan* ("Select<br>component") → **Mouse Selection ON** → click the<br>open dropdown → **Scan** → results show "Total<br>issues". 📘 Install from the Chrome Web Store ("axe<br>DevTools – Web Accessibility Testing"). |
| **Chrome DevTools**<br>**– Elements** | `[01:26]–`<br>`[01:34]` | 🎥 Find the `<iframe>` → open its `src` in a new tab<br>→ repeat the Rendering steps. |

## 5. How to test it yourself – step-by-step checklist

Open the page and DevTools. Enable **Rendering** → **Emulate a focused page**.

List all hidden components on the page (dropdowns, filters, ⋮ menus, date pickers, modals).

For each: open it → axe → **Partial page scan** → Mouse Selection ON → select → **Scan** → export/copy the results into your report's *Exported Results* tab with the component name.

If the component is in an iframe: Elements → `<iframe>` → open `src` in a new tab → repeat steps 1–3 there.

**Turn "Emulate a focused page" off.**

Manually test each component: keyboard open/close (Enter, Space, Alt+↓, Esc), arrow navigation, focus return to the trigger, `aria-expanded` announced, selected value announced (VoiceOver: `Ctrl+Option+→` / NVDA: arrows).

Log axe issues plus the manual findings; note in QA comments "scanned with Emulate a focused page".

## 6. Common bugs & how to log them

Bugs you typically find once you can finally scan the open dropdown:

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Listbox options have no<br>accessible name / role | 4.1.2 (A) | Major | `[Interviews > Created`<br>`in] Dropdown options not`<br>`exposed as options to AT` |
| Trigger doesn't expose<br>expanded/collapsed | 4.1.2 (A) | Major | `[Interviews > Show]`<br>`Dropdown trigger missing`<br>`aria-expanded` |
| Selected option text fails<br>contrast in the open list | 1.4.3 (AA) | Minor/Major | `[Interviews > Show]`<br>`Highlighted option text`<br>`contrast 2.9:1` |
| Esc doesn't close the<br>menu or focus isn't<br>returned | 2.1.1 (A), 2.4.3<br>(A) | Major | `[Interviews > Row menu]`<br>`Esc does not close menu;`<br>`focus lost to <body>` |
| Arrow keys don't move<br>between options | 2.1.1 (A) | Major | `[Library > Role filter]`<br>`Options not reachable`<br>`with arrow keys` |
| Menu closes when the<br>pointer moves slightly off<br>it | 1.4.13 (AA),<br>2.5.x | Minor | `[Header > More] Menu`<br>`closes on mouseleave`<br>`before user reaches item` |

## 7. Interview / revision questions

1. **Why does a dropdown close when you click into DevTools?** DevTools takes focus. The page blurs, and the component's on-blur/click-outside logic closes it.

2. **Where is "Emulate a focused page"?** DevTools ⋮ → More tools → Rendering (or Command Menu → "Emulate a focused page").

3. **What does it do?** It keeps the page behaving as if it still has focus, so focus- dependent UI doesn't disappear while you work in DevTools.

4. **What extra step is needed for a component inside an iframe?** Open the iframe's `src` URL in a new tab and apply the setting there before scanning.

5. **Why switch the setting off afterwards?** It can mask real focus and blur bugs and mislead focus-related testing.

6. **Name a fallback if the component still closes.** Freeze the page with a delayed `debugger` statement, or force `:hover` / `:focus` with the Elements `:hov` panel.

7. **After a clean partial scan of a dropdown, is the dropdown accessible?** Not necessarily. You still need the keyboard and screen-reader checks (open/close keys, arrows, Esc, focus return, states announced).

## 8. 🧪 Hands-on task – "Scan five disappearing components"

**Objective:** become fluent with Emulate a focused page and partial scans on components that close on blur.

**Sites (verified working):**

- ARIA APG combobox: [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) (known-good reference)

- ARIA APG menu button: [https://www.w3.org/WAI/ARIA/apg/patterns/menu-](<https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/>) [button/examples/menu-button-links/](<https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/>)

- Search suggestions on [https://www.amazon.in/](<https://www.amazon.in/>) or [https://www.flipkart.com/](<https://www.flipkart.com/>) (type a few letters to get the suggestion list)

- Deque's inaccessible demo: [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>) (menus and widgets that fail)

**Tools:** Chrome DevTools (Rendering, Elements), axe DevTools, VoiceOver or NVDA.

**Steps:**

1. On the Amazon/Flipkart search box, type "lap" so the suggestion list appears. Click the axe panel. Does the list vanish? (It usually does.)

2. Enable **Emulate a focused page**, show the suggestions again, run a **partial** **scan** of the suggestion list and record the issue count.

3. Repeat on the APG combobox (listbox open) and the APG menu button (menu open). These should be near-clean.

4. On the Mars demo, find two menus or popups and scan them the same way.

5. For all five, do the manual checks: open with keyboard, arrows, Esc, focus return, announced states.

6. Turn the setting off and confirm the components now close on blur again.

**What to look for / hints:** e-commerce suggestion lists often lack `role="listbox"` / `option` , an `aria-activedescendant` link or an announced result count (4.1.3 Status Messages). The APG examples show the expected markup; compare them in the Accessibility pane. The Mars demo should give clear failures.

**Deliverable:** a table with Component | Site | Closes without the setting? (Y/N) | axe issues (partial scan) | Keyboard OK? | SR announces state? | Bug titles. Include at least 3 bug reports.

**Time estimate:** 45–60 minutes.

✅ **You are done when…** you have a partial-scan result for all five components while they were open, at least one comparison against the APG "known good" markup, and you have switched the setting off again.

## 9. Key takeaways

- Dropdowns close during scans because **DevTools steals focus** and the page blurs.

- Fix: **DevTools** ⋮ → **More tools** → **Rendering** → **Emulate a focused page** (uncheck/recheck if it's already on), then open the component and run the axe **partial scan** with **Mouse Selection ON**.

- For **iframes**: open the iframe's `src` **in a new tab** first, then do the same.

- **Switch it off afterwards**, because it can hide real focus bugs.

- A clean partial scan is only half the test. Always do the **keyboard and screen-** **reader** checks of the open component.

## Links preserved from PDF

- <https://app.notion.com/p/Session-08-axe-DevTools-Hands-on-Full-Page-Partial-Page-Scans-Exports-and-the-Coverage-Sheet-409a50e0dca381e78f4fcfc73a9b91ad?pvs=21>
