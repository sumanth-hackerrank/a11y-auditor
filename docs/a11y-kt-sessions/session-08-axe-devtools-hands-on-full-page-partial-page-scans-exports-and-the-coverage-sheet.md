<!-- Converted from: Session 08 – axe DevTools Hands-on Full-Page & Par 409a50e0dca381e78f4fcfc73a9b91ad.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 08 – axe DevTools Hands-on: Full-Page & Partial- Page Scans, Exports and the Coverage Sheet

> 💡 🎯 **What you will learn:**
>
> - How to **install axe DevTools**, pick a role, sign in to the team's shared **Pro** account and apply the two mandatory settings (**WCAG 2.2 AA**, **Best Practices OFF**)
>
> - What "**axe covers ~57%**" really means, and why the other ~43% needs manual testing
>
> - The team's **two-phase automated workflow**: (1) full-page scans run by a Jenkins job and published as an *Accessibility Compliance* *Report* with CSV export; (2) **partial-page scans** of *hidden* *components* (drop-downs, filters, modals) that you do by hand
>
> - How to fill the per-page **Accessibility test coverage sheet** (Exported Results, hidden components, and the 79-checkpoint checklist)
>
> - How to decide what counts as a separate page vs a hidden component, and how third-party areas (the VS Code-based IDE) are handled
>
> 🎥 Source: `A11ySession8.mp4` · Duration 58:30 · Presenter: Sathwika (with Vinuthana; questions from Chandan, Priyanka and Sarthak)

**Before you start:** read 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>) if terms like WCAG, success criterion or screen reader are new. Full install steps for every tool

are in 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>) (section 1 is axe DevTools). Shortcuts and the WCAG A/AA matrix are in ⚡ [90 · Cheat Sheets](<https://app.notion.com/p/90-Cheat-Sheets-409a50e0dca3816a965cf22467db8878?pvs=21>).

## 1. Session summary

This was the first **hands-on** session: everyone installed and used the tool live during the call. Sathwika uninstalls and reinstalls the **axe DevTools** Chrome extension to show the steps, then explains the most misunderstood number in accessibility testing: automated axe checks cover **about 57%** of the work. If every axe issue on a page is fixed, you can say the page is "57% accessible". The remaining ~43% can only be found by manual testing, and that is where most issues and most effort are. Everyone signs in to the **same shared Pro account**, because the team plans to buy one Pro subscription, and uses the same HackerRank test account so developers can reproduce bugs. She sets the standard to **WCAG 2.2 AA** and turns **Best Practices off**. She then explains the two-phase process. **Phase 1, full-page scans**, is automated: a Slack command triggers a Jenkins job that scans every in-scope URL on **production** and publishes an *Accessibility Compliance Report*. Its **Export to CSV** button produces every issue with rule ID, description, impact, WCAG tags, selector and source code. Each tester filters the CSV for their page and pastes the rows into the *Exported* *Results* tab of that page's coverage sheet. **Phase 2, hidden components**, is manual. Anything that only appears after an interaction (Role/Skill/Type filters, date pickers, modals) is listed in the sheet and scanned with **Partial Page Scan**, one component at a time: Mouse Selection OFF → open the component → Mouse Selection ON → select the whole component → Scan → Export CSV → paste. Finally, on the 79-checkpoint checklist tab, every row axe can detect is marked "Axe scanned and violations reported". The empty rows left are your manual- testing to-do list. The Q&A covers why the automation doesn't scan hidden components (duplicates), how to treat the third-party VS Code IDE (test and list everything; developers decide what to fix), and when a URL change counts as a new page.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **axe DevTools** | Deque's browser extension that runs the<br>**axe-core** rule engine on a page and lists<br>accessibility violations. | The "axe DevTools" tab<br>inside Chrome DevTools. |
| **axe-core** | The open-source JavaScript engine<br>behind axe DevTools, Lighthouse's<br>accessibility audit and many CI tools. | Version shown in the<br>panel: "axe-core 4.10.3". |
| **Free vs Pro** | Free = full-page scan only. **Pro** (paid)<br>adds Partial Page Scan, **User Flow**<br>**Analysis**, **Intelligent Guided Tests (IGT)**,<br>saved tests and exports. | "Your free trial of axe<br>DevTools ends in 9 days." |
| **Full Page Scan** | Scans the whole DOM currently loaded. | Run on the Library page:<br>12 issues. |
| **Partial Page Scan** | Scans only the element(s) you select.<br>Used for components that appear after<br>interaction, to avoid duplicates. | Scan only the open<br>"Type" filter drop-down. |
| **Hidden**<br>**component** | UI that isn't visible on page load and<br>appears after a click/hover, *without* the<br>URL changing. | Role / Skill / Type filters,<br>date-range picker, a<br>modal. |
| **Mouse Selection**<br>**ON/OFF** | Toggle in Partial Page Scan. OFF lets you<br>interact with the page normally (open a<br>menu). ON lets you click to pick the<br>element to scan. | OFF → open filter → ON<br>→ click the whole list. |
| **Best Practices** | axe rules that are recommended but not<br>WCAG requirements. The team turns<br>them **off**. | "Ensure all page content<br>is contained by<br>landmarks" (best<br>practice). |
| **Accessibility**<br>**standard** | The rule set axe tests against: WCAG<br>2.0/2.1/2.2 A/AA/AAA, Section 508, EN<br>301 549, Trusted Tester. | Set to **WCAG 2.2 AA**. |
| **Section 508** | US federal law requiring government ICT<br>to be accessible. It references WCAG 2.0<br>AA. | Needed when selling to<br>US government<br>customers. |
| **EN 301 549** | The European accessibility standard for<br>ICT (includes WCAG 2.1 AA for web),<br>used by the **European Accessibility Act**<br>**(EAA)**. | One of the "European<br>standards" mentioned. |
| **Impact / severity** | axe's rating: **Critical, Serious, Moderate,**<br>**Minor**. | colour-contrast = Serious. |
| **Rule ID** | axe's identifier for a rule. | `color-contrast` , `nested-`<br>`interactive` , `target-`<br>`size` . |
| **Test coverage** | How much of the product (every page<br>and component) and of the checklist has<br>been tested. | "100% of the 66 Screen<br>URLs scanned". |
| **Accessibility**<br>**Compliance**<br>**Report** | The team's HTML dashboard produced<br>by the Jenkins accessibility job (pages,<br>violations by impact, product/scrum,<br>export CSV). | 48 pages, 18 violations,<br>axe-core 4.10.3. |
| **Scrum owner** | The QA owning a product area ("scrum")<br>who lists its URLs and creates its<br>coverage sheets. | Screen, Library,<br>Interviews, Projects ... |

## 3. In-depth notes

### 3.1 Why a hands-on session \[00:00\]

Sathwika explains that axe DevTools is easy to use but covers a big share of the work, so it must be done **exactly right**. The automated part is done together on the call. Manual testing takes longer and is done by each person afterwards.

### 3.2 Installing axe DevTools \[01:17\]

![axe DevTools Chrome Web Store listing](assets/session-08/s08-p05-img01.png)

> **AI image explanation (PDF page 5):** The browser extension’s store page shows its name and Add to Chrome button, with DevTools docked below. It introduces the extension used for the session’s automated scans.

The genuine listing is published by [deque.com](<http://deque.com/>), with about 400,000 users. Check the publisher

before installing.

Steps shown in the video (🎥):

1. Search **"axe DevTools Chrome extension"** (or open the listing linked in the 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>)).

2. Click **Add to Chrome** → **Add extension**.

3. **Refresh the page** you want to test, then right-click → **Inspect** (or `F12` / `Cmd +` `Option + I` ).

4. In the DevTools tab bar (Elements, Console, Sources, …, Lighthouse, Recorder) a new **axe DevTools** tab appears. If you can't see it, click `»` to find it, then drag it into the visible tab bar.

> 💡 💡 **Tip:** DevTools tabs only load when DevTools opens. If you installed
>
> the extension with DevTools already open, close and reopen DevTools

> (or reload the page) before looking for the tab.

### 3.3 The "57% coverage" idea \[03:54\]

Sathwika's explanation:

- Take every target standard together (**WCAG 2.1 AA**, now adding **WCAG 2.2** **AA**, plus European standards and **Section 508**) as 100%.

- axe DevTools covers about **57%** of that. If you finish the axe scans on a page and developers fix everything, the page is **57% accessible**.

- The remaining **43%** needs manual expertise. That part produces **more issues** and is **harder** to test, but it still only adds up to 43%. Accessibility means **100%**.

> 💡 ⚠ **Note (what the 57% figure really is):** the number comes from a
>
> **Deque study** of thousands of real audits, which found that automated axe-core tests found about **57% of all issues by volume**. That's high because the most common issues (colour contrast, missing names, missing alt text) are automatable. Measured by **WCAG success criteria**, automation fully covers far fewer, roughly 20–30%. Many SCs (meaningful alt text, focus order, reading order, captions, error suggestions) need a human. So treat "57%" as "a large share of the bugs you'll find", **not** "57% of the checklist is done". Never sign off a page as accessible based only on an axe scan. Also, a clean axe result ("0 issues") does **not** mean the page passes.

### 3.4 Shared account and test account \[05:32\]

- Everyone logs in to **HackerRank for Work (production)** with the **same shared** **accessibility test account** (credentials were shared privately on Zoom chat, not reproduced here). Reason: when you report an issue, any developer can log in to the same account and reproduce it.

- The team plans to buy **one axe DevTools Pro subscription** for one shared Deque account instead of one per person. In the video the trial had "only nine days remaining", and buying the licence was being followed up.

- **Don't** use "log out from all active sessions" on the shared test account. It would log everyone out.

> 💡 🔒 **Security note:** never paste shared credentials into bug reports,
>
> screenshots, Slack threads or notes like these. Use the company's password manager or ask your lead.

### 3.5 First launch: role, terms and signing in \[08:02\]

![axe onboarding role selection](assets/session-08/s08-p07-img01.png)

> **AI image explanation (PDF page 7):** A Welcome to axe DevTools dialog asks the user to select a role, with choices including Developer, Tester, Designer, and Accessibility Specialist. The popup appears during initial extension setup.

On first launch axe asks your role. The team picks Tester and accepts the Terms of Service.

1. Open the **axe DevTools** tab. A *Welcome to axe DevTools* box asks **Select your** **role**. Choose **Tester**, tick *I accept the Terms of Service*, and click **Start using**

**axe DevTools**.

2. The start screen shows the free **Full Page Scan** and the Pro-only features (**User Flow Analysis**, **Partial Page Scan**, **Intelligent Guided Tests** for Table, Keyboard, Modal Dialog, Interactive Elements, Structure, Images, Forms; export).

![axe full-page and partial-page scan options](assets/session-08/s08-p08-img01.png)

> **AI image explanation (PDF page 8):** The extension home screen offers Full Page Scan, Partial Page Scan, and guided tests for tables, keyboard, modal dialogs, interactive elements, images, and forms. The screenshot distinguishes broad scanning from component-specific testing.

The start screen. Today only Full Page Scan and Partial Page Scan are used; IGT and User Flow

are covered in later sessions.

3. **Sign in** (top of the panel, *Sign up / Sign in*) → **Sign in with email** (not Google or Okta) using the shared Deque account details.

4. After the browser login, **click "Sign in" again in the DevTools panel** so it syncs with the logged-in account (Vinuthana's tip). If you get *"Unable to authenticate* *with the axe server"*, close that bar, click Sign in again and choose email.

5. When it works, *Sign up / Sign in* is replaced by **View saved tests** and **Settings**.

> 💡 ⚠ **Note from the Q&A:** Priyanka signed in with her own Google account
>
> and got "Start a trial". That's the wrong account: personal sign-ups create separate trials. Use the shared credentials.

![Saved axe test results](assets/session-08/s08-p09-img01.png)

> **AI image explanation (PDF page 9):** The saved-test view lists earlier scans with different issue counts and identifies a most recent test with 21 issues. It demonstrates reviewing stored scan results rather than starting a new scan.

After signing in: View saved tests lists every saved scan on the shared account, so everyone

can see each other's results.

### 3.6 The two mandatory settings \[16:51\]

Before **every** testing session, check:

1. **Settings** → **Select accessibility standard** → **WCAG 2.2 AA**, then **Save**. (She set it on the shared account so it syncs to everyone. European standards will be handled separately later.)

2. **Best Practices: OFF**. After any scan, check the toggle in the results footer ( `Best Practices: OFF` ). If it's ON, results include non-WCAG rules and your counts won't match the team's.

![axe settings for standard and best practices](assets/session-08/s08-p10-img01.png)

> **AI image explanation (PDF page 10):** The settings panel shows best-practice controls and an accessibility-standard selector displaying EN 301 549. Additional options for the axe-core version and review settings appear below.

Settings: the standard drop-down (here still on EN 301 549) and the Best Practices radio.

Choose WCAG 2.2 AA and Disable.

![Saving the selected axe scan configuration](assets/session-08/s08-p11-img01.png)

> **AI image explanation (PDF page 11):** The same settings view includes Save and Back controls beneath the selected standard. It shows where scan settings are committed before returning to the results.

The standard list: WCAG 2.0/2.1/2.2 at A, AA and AAA, Section 508, Trusted Tester and EN 301

549.

![Saved settings and a zero-issue full-page result](assets/session-08/s08-p12-img01.png)

> **AI image explanation (PDF page 12):** A confirmation says the settings have been saved, while the scan overview reports zero automatic issues. The panel also reminds the tester to scan additional page states and continue manual testing.

The footer under the results confirms the settings: Best Practices OFF · WCAG 2.2 AA ·

Experimental OFF. Glance at it every time.

> 💡 ⚠ **Note on standards:** WCAG 2.2 AA includes everything in 2.1 AA
>
> **except 4.1.1 Parsing** (removed in 2.2) and adds 6 new A/AA criteria (2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 2.5.8 Target Size, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication). Only some of those are automatable. For example `target-size` is an axe rule and appears in the results below. Section 508 = WCAG **2.0** AA, and EN 301 549 v3.2.1 = WCAG **2.1** AA, so a 2.2 AA scan covers both for web content.

### 3.7 Coverage means every component \[17:44\]

For a page like **Interviews**, saying it's "57% covered" requires that **all** of its UI was scanned, including things not visible on load: **drop-downs, filters, modals**. So testing happens in **two phases**:

| Phase | What | Who/how |
| --- | --- | --- |
| 1. Full-page scan | Every in-scope URL, on load | **Automated** (Jenkins job,<br>Slack trigger) |
| 2. Hidden<br>components | Menus, filters, pickers, modals<br>opened on the page | **Manual**, with **Partial Page**<br>**Scan** |

### 3.8 Phase 1: automated full-page scans \[18:49\] How it runs (🎥):

1. In Slack (any channel, even a DM with the bot), send the trigger command for the accessibility regression job (shown as `/trigger Regression_JS_Accessibility` ). It works like the team's sanity trigger command.

2. The **Jenkins Trigger Bot** replies "Jenkins job successfully triggered", then sends a personal notification when finished (**about 10–15 minutes**; in the demo 12:00 → 12:25).

3. It runs on **production** ("whatever the customer is facing") with the shared accessibility test account, so developers can reproduce.

4. Open **Test Execution Report** → **Aggregate Report** → **axe report**. This opens the **Accessibility Compliance Report**.

![Accessibility report summary and impact chart](assets/session-08/s08-p14-img01.png)

> **AI image explanation (PDF page 14):** An Accessibility Compliance Report displays 48 total pages and 18 total violations, with an impact-level bar chart below. The screenshot illustrates a consolidated report generated from scan results.

The generated report: total pages scanned, total violations, axe-core engine version, and charts

by impact and by product.

![Report filters and per-page results](assets/session-08/s08-p15-img01.png)

> **AI image explanation (PDF page 15):** The report shows impact counts, product categories, a search field, and a candidate-site page entry with Violations and Passed tabs. It demonstrates navigating from summary totals to findings for a particular page.

Drill-down: counts per impact level and per product/scrum, then a card per page with its

violations and passes.

5. Click **Export to CSV** (added by Venkat). The CSV has every column the team used to type by hand: rule ID, description, help, help URL, impact, whether manual review is needed, selector, summary (how to fix), source code, WCAG tags, page URL and title.

**Where the URLs come from:** each scrum owner adds their in-scope URLs to the shared **HRW scope** sheet (*Recruiter + Candidate Interview + Candidate Test –* *Scrum owners*), one tab per product, with columns *Page Name* and *Page URL* (and a column for duplicate URLs plus a screenshot link). Sathwika collects them into the CSV the automation reads. **Duplicate URLs are handled by the** **automation.**

**What each tester does with Phase 1 results:**

1. Get the latest exported CSV that Sathwika shares on the team QA Slack channel.

2. **Filter by your page name** (it matches the page name in the scope sheet).

3. Copy those rows into the **Exported Results** tab of that page's **Accessibility** **test coverage sheet**.

![Exported axe results in a spreadsheet](assets/session-08/s08-p16-img01.png)

> **AI image explanation (PDF page 16):** The Exported Results tab contains rule IDs, descriptions, help URLs, impact, review flags, selectors, summaries, source code, and tags. It preserves technical details needed to investigate and report each automated finding.

Exported Results tab: one row per axe violation instance. These columns replace the old manual

write-up.

**The per-page coverage sheet:** the scrum owner creates **one sheet per page** (e.g. 18 URLs → 18 sheets) by duplicating the template and clearing it. Tabs: **"79 + new** **standards check list"**, **"Test coverage on URL Page"** (hidden components), **"Exported Results"**, plus a scratch tab to ignore. Developers fix page by page, which is why results are split per page. At the end, e.g. Screen's 66 unique URLs → 66 sheets.

### 3.9 Phase 2: list the hidden components \[26:12\]

On the page under test (demo: **Library**), list everything that appears only after interacting, in the **Test coverage on URL Page** tab: one row per component, with *Page* = "Library Page" and *Hidden components* = "Role filter", "Skill filter", "Type

filter", "Sorting filter", "Select date range", the "My company" library switch, and so on.

![Coverage sheet listing hidden components](assets/session-08/s08-p17-img01.png)

> **AI image explanation (PDF page 17):** A separate sheet pairs Library Page entries with Role Filter, Skill filter, and sorting filter. The list records component states that need scans in addition to the default page.

The hidden-components list for the Library page. This is your test scope for Phase 2.

**Rules from the session:**

- **URL changes = not a hidden component.** If clicking (e.g. **Try** on a test) loads a new URL, that's a separate page and should already be its own row in the scope sheet.

- **Modals** can be counted as hidden components. It's the scrum owner's call how to split, as long as **every corner** of HackerRank for Work is covered.

- **Why list them at all?** It proves 100% scope was audited (like a functional test- coverage list), and tells developers exactly which components were checked.

- **When?** (Vinuthana's clarification) Not as a separate exercise. First fill the scope sheet with unique URLs. Then, when you do your page's scans, add its hidden components.

**Q (Chandan): why doesn't automation click and scan hidden components?** Because a full-page scan after opening a menu re-scans the **whole page behind** **it**, producing **duplicate issues**. Partial scans only check the new component.

### 3.10 Phase 2: Partial Page Scan step by step \[32:31\]

Don't run Full Page Scan by hand. Automation already did it, and running it again only creates duplicates. Use **Partial Page Scan** only.

Exact steps as shown (🎥), on **Library**:

1. Right-click → **Inspect** → **axe DevTools** tab → **Partial Page Scan**. The panel changes to *Select component: Choose the part of your page you'd like to test*. Moving the mouse now draws a **pink dashed box** around elements.

2. **Don't click anything yet.** Click **Mouse Selection** to set it to **OFF**. Now you can use the page normally.

3. Open the hidden component (e.g. click the **Role** filter so its list is open).

4. Set **Mouse Selection: ON**.

5. Hover until the pink box surrounds the **entire component** (the whole drop- down panel, not one option inside it). Click to select it. It appears under **Element selected** with its selector (e.g. `div.c-PJLV…hasFooter-false` ). The *Highlight* button outlines it on the page.

6. Click **Scan**. Only that component is analysed.

7. Record the result in the *Test coverage on URL Page* tab (*Status*: "Scanned – no issues found" or "Scanned and issues found").

8. If there are issues: **Export** → **choose "CSV"** → **Export**, open the file, copy the rows into **Exported Results** under the full-page rows.

9. For the next component, click **Start new scan** → **Partial page scan** and repeat. **One component per scan.**

![Selecting a role-filter component for a partial scan](assets/session-08/s08-p19-img01.png)

> **AI image explanation (PDF page 19):** The role dropdown is outlined in purple while axe’s Select component view shows the chosen element and a Scan button. It demonstrates limiting the scan to an exposed component.

Step 5: the whole Role drop-down is boxed. Select the full panel, not a single option.

![Mouse-selection mode before confirming a component](assets/session-08/s08-p19-img02.png)

> **AI image explanation (PDF page 19):** The dropdown is outlined with a dotted boundary and the panel says no element is selected while Mouse Selection is on. The screenshot shows the selection step before committing the scan target.

Hover until the box wraps the entire component, then click to select it.

![Confirmed component selection and highlight toggle](assets/session-08/s08-p20-img01.png)

> **AI image explanation (PDF page 20):** The selected dropdown’s element appears in the axe panel, with controls to toggle its highlight or remove the selection. The Scan button runs the check against the confirmed target.

Scan → "analyzing your page…" → results for the selected component only (the Role filter had 0

issues, while the full page had 12).

![Selecting a sorting-menu item in a side-docked panel](assets/session-08/s08-p20-img02.png)

> **AI image explanation (PDF page 20):** axe is docked on the right while the Library sorting menu is expanded, with Attempts outlined. The example shows selecting exposed menu content in a different DevTools layout.

Mouse Selection ON with the DevTools panel docked right. The tooltip shows the element's tag

and size, and the DOM tree lets you pick a parent if the box is too small.

**The demo's findings:** the **Role** filter → **0 issues** (full page had **12**, so the drop- down itself is clean). **Type** filter → **33** issues for Sathwika, **43** for Sarthak. **Why did the counts differ?** `[38:36]`

1. **The component must be fully visible.** A drop-down partly cut off by DevTools gave fewer issues. Sathwika docked DevTools to the **right side** to make the list fully visible and got a different count. Dock DevTools so the whole component is on screen.

2. **Different data.** She was in the **"My company"** library and others were in the **HackerRank** library, which has more items. axe counts every *instance*, so more options = more issues. The **types** of issues are the same, and fixing the shared component fixes all instances. So **either count is acceptable**: report what you get.

> 💡 💡 **Tip (senior tester):** to make scans reproducible, write in your sheet
>
> *which* data state you scanned (library, filters, account). When comparing with a colleague, compare **rule IDs** first, not totals.

![axe export-format dialog](assets/session-08/s08-p22-img01.png)

> **AI image explanation (PDF page 22):** An Export dialog offers JSON, CSV, and JUnit XML, with a selector for which issues to export. The scan results remain visible behind it alongside an expanded skill-filter menu.

Export: pick CSV. The list behind shows typical rules: `color-contrast` (1.4.3), `nested-interactive`

(4.1.2) and `target-size` (2.5.8).

![Recording component-scan completion](assets/session-08/s08-p23-img01.png)

> **AI image explanation (PDF page 23):** The coverage sheet now includes a status column: the role and sorting filters show no issues found, while the type filter is marked scanned with issues found. This records which hidden states have actually been tested.

Recording the outcome per hidden component. No need to list the issues here; they go in

Exported Results.

**Why exports matter:** previously testers filled *page, category, success criterion,* *severity and description* by hand, Googling the severity for each issue type and writing descriptions detailed enough that developers wouldn't come back with questions. The export now contains the **summary, description (e.g. the exact** **foreground/background colours for contrast), source code, tags, selector and** **rule ID** automatically.

Once full-page + partial-page results are in the sheet, the page is **57% tested**. Once fixed, it is **57% accessible**.

### 3.11 Q&A: IDE, third-party parts, and URLs vs pages \[46:43\]

- **Shared IDE with no own URL (Sarthak):** give it a **page name** plus a screenshot, and Sathwika will write an automation test that opens a URL where the IDE loads. Its hidden components still need partial scans.

- **Third-party VS Code (**[**vscode.dev**](<http://vscode.dev/>)**) inside the IDE iframe:** in an earlier exercise only HackerRank-built parts were tested. The rule now is **test and list** **every issue on our pages**, including third-party parts. **Developers** decide whether to fix or mark as third-party.

- **Projects question URLs (Priyanka):** if a URL changes **and** the UI changes (e.g. *Data Science*, *AWS*, *Azure*, *DevOps* environments look different) → separate row. If several stacks lead to the **same** next page/UI → **one URL is enough**. "Different UI components must be scanned; one sample of identical UI is enough."

- **Avoid re-testing shared components:** the IDE is the same across products. If it's been tested in one (e.g. question creation or interviews), don't redo it elsewhere. Candidate-site V2 is owned by Vinuthana and Manasa.

### 3.12 Last step: mark the checklist \[54:25\]

The **"79 + new standards check list"** tab lists every checkpoint (Text Alternatives → Alternative Text (Active Images), (Informative Images), (Complex Images), (Decorative Images) …). It matches the checklist shared on the team channel, which has a **"Detected by axe: Yes/No"** column. The **Yes** rows are where the 57% comes from.

For every row with **Detected by axe = Yes**, set *Test Result* to **"Axe scanned and** **violations reported"**. The rows still **empty** are your **manual testing to-do list**: open each checkpoint's link, read the expectation, test, and mark **Pass / Fail / Not** **Applicable / Out of scope**.

![Checklist statuses for automated findings](assets/session-08/s08-p25-img01.png)

> **AI image explanation (PDF page 25):** The checklist’s image checkpoints have dropdown values saying “Axe scanned and violations reported.” This status records automated work while leaving the distinction from completed manual checks visible.

After marking axe-covered rows, the empty rows are exactly the manual work left.

> 💡 ⚠ **Note:** "Axe scanned" means the *automatable part* of that checkpoint
>
> was checked. For several checkpoints (e.g. alt text, contrast on images, labels) axe only checks that something *exists*, not that it's *meaningful or* *correct*. Do a quick manual check on those too: an image with `alt="image"` passes axe but fails WCAG 1.1.1.

### 3.13 Recap from the presenter \[56:52\]

Install the extension → sign in with the shared Pro account → WCAG 2.2 AA + Best Practices OFF → paste the full-page results from the shared CSV → list hidden components → partial-scan each one → export & paste → mark axe rows in the checklist → start manual testing. Other Pro features (IGT, User Flow) were deliberately left for later. Rollout started the next day.

## 4. Tools shown in this session

### 4.1 axe DevTools browser extension (Deque) – free + Pro

- **Where in the video:** whole session. Install `[01:17]` , role/sign-in `[08:02]` , settings `[16:51]` , partial scans `[33:49]` , export `[42:05]` .

- **Install (general + video):** Chrome Web Store → search "axe DevTools – Web Accessibility Testing" (publisher [**deque.com**](<http://deque.com/>)) → **Add to Chrome** → reload the page → `F12` / `Cmd+Option+I` → **axe DevTools** tab. Edge: same listing via Edge Add-ons. Firefox: [addons.mozilla.org](<http://addons.mozilla.org/>) "axe DevTools". Full steps: 🧰 [80 · Tools: Install & Usage Guide](<https://app.notion.com/p/80-Tools-Install-Usage-Guide-409a50e0dca38139b3d4c6c9f8cafc13?pvs=21>).

- **Use exactly as in the video** 🎥**:** role **Tester** → sign in by **email** with the shared account → click **Sign in** again in the panel to sync → **Settings: WCAG 2.2 AA,** **Best Practices Disable** → **Save** → **Partial Page Scan** → Mouse Selection **OFF** → open component → **ON** → select whole component → **Scan** → **Export** → **CSV**.

- **General (not in video): Highlight** shows the failing element on the page; **Inspect** jumps to it in Elements; **More info** opens the Deque University rule page with fix guidance.

### 4.2 Chrome DevTools

- **In the video:** host for the axe tab; docking DevTools **to the right** so drop- downs are fully visible (⋮ menu in DevTools → *Dock side* → right).

### 4.3 Jenkins + Slack "Jenkins Trigger Bot" (internal)

- **In the video:** the trigger command for `Regression_JS_Accessibility` → job notification → Test Execution Report → Aggregate Report → axe report. Internal tool, ask your lead for access.

### 4.4 Accessibility Compliance Report (internal HTML report)

- **In the video:** totals, violations by impact and product, per-page cards, **Export** **to CSV**.

### 4.5 Google Sheets (HRW scope sheet + per-page Accessibility test coverage sheets) and Apple Numbers

- **In the video:** scope sheet per product; coverage sheet tabs; Numbers used on Mac to open the downloaded CSV (any spreadsheet app works, or *File →* *Import* in Google Sheets).

## 5. How to test it yourself – step-by-step checklist

axe DevTools installed from the [**deque.com**](<http://deque.com/>) listing; axe tab visible in DevTools.

Signed in to the correct (team) account; panel shows *View saved tests* and *Settings*.

**Settings:** standard = **WCAG 2.2 AA**, **Best Practices = OFF**, Experimental OFF. Check the results footer.

Page is in the scope sheet with a **Page Name** and **Page URL**.

Full-page results for the page copied from the shared CSV into **Exported** **Results**.

Every hidden component (menus, filters, pickers, tooltips, modals, accordions, tabs) listed in **Test coverage on URL Page**.

Each hidden component scanned with **Partial Page Scan**, one per scan, **fully** **visible** and the **whole** component selected.

Status recorded for each; issues exported as **CSV** and appended to Exported Results.

Checklist rows with *Detected by axe = Yes* marked "Axe scanned and violations reported".

Remaining rows planned for **manual testing** (keyboard, screen reader, zoom/reflow, content checks).

No credentials or personal data in any screenshot or report.

## 6. Common bugs & how to log them

These are the rules seen in the session's exports, plus other very common axe findings:

| Issue (axe rule ID) | WCAG SC | Severity (axe<br>impact) | Sample bug title |
| --- | --- | --- | --- |
| Text contrast below<br>4.5:1 ( `color-contrast` ) | 1.4.3 Contrast<br>(Minimum), AA | Serious | `[Library] Question card`<br>`metadata text #8C8C8C on`<br>`#FFFFFF has 3.4:1`<br>`contrast (needs 4.5:1)` |
| Interactive control<br>inside another<br>( `nested-interactive` ) | 4.1.2 Name, Role,<br>Value, A | Serious | `[Library] 'Add' button`<br>`nested inside clickable`<br>`card; not announced by`<br>`screen readers` |
| Touch target under<br>24×24 px ( `target-`<br>`size` ) | 2.5.8 Target Size<br>(Minimum), AA<br>(2.2) | Serious | `[Library] Filter clear`<br>`'x' icon target is 16×16`<br>`px with insufficient`<br>`spacing` |
| Button without<br>accessible name<br>( `button-name` ) | 4.1.2, A | Critical | `[Interviews] Kebab menu`<br>`icon button has no`<br>`accessible name` |
| Form field without<br>label ( `label` ) | 1.3.1 / 4.1.2, A | Critical | `[Type filter] Search`<br>`input has no`<br>`programmatic label` |
| Image without alt<br>( `image-alt` ) | 1.1.1 Non-text<br>Content, A | Critical | `[Home] Promo banner`<br>`image missing alt`<br>`attribute` |
| Duplicate IDs<br>referenced by ARIA<br>( `duplicate-id-aria` ) | 4.1.2, A (2.1) | Critical | `[Skill filter] Options`<br>`share id used by aria-`<br>`labelledby` |
| ARIA attribute not<br>allowed ( `aria-`<br>`allowed-attr` ) | 4.1.2, A | Critical | `[Role filter] aria-`<br>`selected used on element`<br>`with role=checkbox` |
| Scrollable region not<br>keyboard focusable<br>( `scrollable-region-`<br>`focusable` ) | 2.1.1 Keyboard, A | Serious | `[Type filter]`<br>`Scrollable options list`<br>`cannot be scrolled with`<br>`keyboard` |

**Writing the bug from an axe export:** title = `[Page/Component] what is wrong` ; include **rule ID**, **WCAG SC + level**, **impact**, **selector** and **source code** from the export, the **page URL**, steps (e.g. "Open Library → click Type filter"), **Actual vs Expected**, the axe **Summary** ("Fix any of the following…") as suggested fix, and a screenshot with *Highlight* on. Severity: start from axe impact, then adjust for user impact and

how often the component appears (see 🧭 [00 · Start Here: Accessibility Foundations](<https://app.notion.com/p/00-Start-Here-Accessibility-Foundations-409a50e0dca3811fa92fe4023b0e8b8c?pvs=21>)).

## 7. Interview / revision questions

1. **What does "axe covers 57%" mean, and what doesn't it mean?** About 57% of real-world issues by volume (Deque study) are automatable. It does not mean 57% of WCAG SCs, or that a 0-issue page is accessible.

2. **Which two settings must be checked before scanning?** Standard = WCAG 2.2 AA and Best Practices OFF.

3. **Why turn Best Practices off?** They aren't WCAG requirements. They add noise and make counts inconsistent across testers.

4. **When do you use Partial Page Scan instead of Full Page Scan?** For components that appear after interaction (menus, filters, modals). It avoids duplicate issues from re-scanning the rest of the page.

5. **What's the correct sequence for a partial scan?** Partial Page Scan → Mouse Selection OFF → open component → Mouse Selection ON → select the whole component → Scan → Export CSV.

6. **Two testers scan the same drop-down and get 33 vs 43 issues. Why, and is** **it a problem?** Different data (more options = more instances) or the component was partly hidden. Not a problem if the rule types match; the fix is the same.

7. **Is a click that changes the URL a hidden component?** No. It's a separate page and should be its own row in the scope sheet.

8. **Should you skip third-party UI (e.g. the VS Code editor) when testing?** No. Test and list everything; developers decide whether to fix or mark third-party.

9. **What export formats does axe DevTools Pro offer?** JSON, CSV and JUnit XML.

10. **What does WCAG 2.2 remove and add compared with 2.1?** Removes 4.1.1

Parsing. Adds 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 at A/AA (plus AAA ones).

🧪

## 8. 🧪 Hands-on task

**Objective:** run the team's full workflow (full scan + hidden-component partial scans + export + coverage sheet) on public sites.

**Sites (verified working):**

- [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>) (Deque's deliberately broken demo; many drop-downs, tabs and a date picker)

- [https://broken-workshop.dequelabs.com/](<https://broken-workshop.dequelabs.com/>) (Deque's broken workshop site)

- [https://www.amazon.in/](<https://www.amazon.in/>) (real site: search suggestions, "All" category drop- down, account flyout)

- Optional: [https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) [autocomplete-list/](<https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>) (a *good* pattern; its open listbox should scan clean)

**Tools:** axe DevTools (free works for full scans; the Pro trial gives Partial Page Scan and export. If you don't have Pro, use the free full scan with the component open and remove duplicates by hand), Chrome DevTools, Google Sheets.

**Steps**

1. Create a Google Sheet named *Accessibility test coverage sheet – Mars* with tabs: `79 + new standards check list` , `Test coverage on URL Page` , `Exported Results` .

2. Settings: **WCAG 2.2 AA**, **Best Practices OFF**. Screenshot the results footer as evidence.

3. **Full Page Scan** of the Mars home page on load. Export CSV (or copy issues) into *Exported Results*.

4. List at least **5 hidden components** (e.g. "From/To" station drop-downs, date picker, the tabbed panel, video player controls, any modal).

5. For each: Partial Page Scan → Mouse Selection OFF → open it → ON → select the **whole** component → Scan → record status → export issues.

6. Repeat 3–5 on [amazon.in](<http://amazon.in/>) (search suggestions list, "All" drop-down, "Hello, sign in" flyout).

7. Compare the APG combobox's open listbox (should be ~0 issues) with Amazon's search suggestions.

8. In the checklist tab, mark which checkpoints axe covered and list 5 checkpoints that still need manual testing for these pages.

**What to look for / hints:** Mars typically shows `color-contrast` , missing form `label` s, `image-alt` , `link-name` , ARIA misuse and `region` (best practice, should *not* appear if Best Practices is off). That's a good check that your settings work. Big commercial sites often show `color-contrast` , `nested-interactive` , `target-size` and `aria-*` issues inside flyouts that a page-load scan misses.

**Deliverable:** the sheet with ≥ 2 pages, ≥ 8 hidden components each with a status, all exported issues, and 3 written bug reports in the format from section 6.

**Time:** 2–3 hours.

**You are done when…** every hidden component you listed has a status; your Exported Results contain both full-page and partial-scan rows with no obvious duplicates; the footer screenshot proves WCAG 2.2 AA / Best Practices OFF; and you can explain in one sentence why an axe "0 issues" result is not a pass.

## 9. Key takeaways

- axe DevTools is the **first** step, not the whole test: it finds ~57% of issues by volume, and the rest is manual.

- **Always** check: **WCAG 2.2 AA**, **Best Practices OFF** (look at the results footer).

- Full-page scans are **automated** (Jenkins → Compliance Report → CSV). **Don't** **re-run them by hand.**

- Your job is **hidden components**: list them, then **Partial Page Scan one at a** **time**, fully visible, whole component selected.

- Different issue *counts* from different data are fine. Compare **rule types**.

- **Export CSV** gives rule ID, impact, WCAG tags, selector, source and fix summary, so no more hand-written descriptions.

- Mark axe-covered rows in the checklist. **Empty rows = your manual-testing** **plan.**

- Use the shared **test account** for reproducibility, and never put credentials in reports.
