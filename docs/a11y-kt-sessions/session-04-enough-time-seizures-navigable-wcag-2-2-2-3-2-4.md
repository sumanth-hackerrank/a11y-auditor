<!-- Converted from: Session 04 – Enough Time, Seizures & Navigable (WC 409a50e0dca381bda506cd59f5f49071.pdf
AI additions are labelled “AI image explanation”. -->

# 🎓 Session 04 – Enough Time, Seizures & Navigable (WCAG 2.2, 2.3, 2.4)

> 💡 🎯 **What you will learn:**
>
> - How to test **time limits**, **moving/blinking content** and **auto-updating** **content** (WCAG Guideline 2.2 "Enough Time")
>
> - What the **three-flashes rule** is and why it is almost always "Not Applicable" on a SaaS product (Guideline 2.3 "Seizures")
>
> - How to test **skip links, headings and landmarks**, **page titles**, **link** **purpose**, **multiple ways** and **descriptive headings/labels** (Guideline 2.4 "Navigable")
>
> - How the team turns the Deque **axe Auditor** checkpoint text into concrete checks on HackerRank pages
>
> - Which "product decisions" the team accepted as *not a blocker*, and how to log those
>
> 🎥 Source: `A11ySession4.mp4` · Duration 44:49 · Presenter: Sathwika (questions from Chandan and Badri)

**Before you start:** read **00 Start Here - Accessibility Foundations** if terms like WCAG, success criterion or screen reader are new. Install steps for every tool are in **80 Tools - Install & Usage Guide**. Keyboard shortcuts and the full WCAG A/AA matrix are in **90 Cheat Sheets - Shortcuts, WCAG Matrix, ARIA**.

## 1. Session summary

This session continues the team's walk through the **79-checkpoint accessibility** **checklist**. The previous session covered section 2.1 (Keyboard Accessible). Here Sathwika covers three more WCAG guidelines. The first is **2.2 Enough Time**: users must be able to turn off, adjust or extend time limits; anything that moves, blinks or scrolls for more than 5 seconds needs a pause/stop/hide control; and content that updates by itself must be controllable. The second is **2.3 Seizures**: nothing may flash more than three times a second unless the flashing area is very small. On HackerRank this has always been Not Applicable. The third, and the one where most bugs turn up, is **2.4 Navigable**. It covers skip navigation (HackerRank requires a "Skip to: Header navigation / Side navigation / Main content / Footer" menu on every page), checking heading and landmark structure with NVDA's Elements List, unique and informative page titles (shown on the create- whiteboard-question steps and interview templates), link purpose (the three "Contact Us" buttons on the pricing page that need different `aria-label` s), multiple ways to reach a page, and descriptive headings and labels (checked with Accessibility Insights for Web's Headings toggle). Throughout, she explains the *Deque axe Auditor* wording of each checkpoint and notes the cases where the product team decided not to fix something.

## 2. Key terms introduced

| Term | Meaning in simple words | Example |
| --- | --- | --- |
| **WCAG** | *Web Content Accessibility*<br>*Guidelines*, the W3C standard that<br>defines what "accessible" means<br>for web content. Versions 2.0, 2.1<br>and 2.2. | "We test against WCAG 2.1 AA." |
| **Success**<br>**criterion (SC)** | A single, testable WCAG rule with a<br>number and a level. | SC 2.4.2 *Page Titled* (Level A) |
| **Level A / AA /**<br>**AAA** | Conformance levels. A = minimum,<br>AA = what laws and contracts<br>usually require, AAA = enhanced. | Most of today's SCs are A; 2.4.5<br>and 2.4.6 are AA. |
| **Checkpoint** | Deque's name for one test step in<br>the axe Auditor. One SC can be<br>split into several checkpoints<br>(2.2.2.a, 2.2.2.b). | "2.4.1.a Skip Navigation,<br>Headings or Landmarks" |
| **axe Auditor** | Deque's web app for a guided<br>*manual* audit. It lists every<br>checkpoint with an Overview, a<br>Testing Methodology and<br>exceptions, and you mark each<br>one Passed/Failed. | `axeauditor.dequecloud.com` ,<br>shown all session |
| **79 checklist** | The team's Google Sheet with the<br>79 checkpoints, a Pass/Fail column<br>and comments for each page<br>tested. | "79 - Accessibility Checklist<br>Sample Report" |
| **Time limit / time-**<br>**out** | Anything that ends or changes<br>after a fixed time: session expiry, a<br>countdown, an auto-advancing<br>carousel. | Test timer, "Your session will<br>expire in 2 min" |
| **Real-time /**<br>**essential**<br>**exception** | A time limit is allowed if it is part of<br>a live event (an auction) or if<br>removing it would break the<br>activity (a timed exam). | A coding test's timer is *essential*. |
| **Flash / general**<br>**flash threshold** | A pair of opposing brightness<br>changes. More than 3 per second<br>over a large area can trigger<br>photosensitive seizures. | A strobing "SALE" banner |
| **Skip link /**<br>**bypass block** | A link, usually the first thing you<br>reach with Tab, that jumps past<br>repeated content (header, menus)<br>to the main content. | HackerRank's "Skip to: Main<br>content" |
| **Landmark** | A region of the page that assistive<br>technology can list and jump to:<br>banner (header), navigation, main,<br>contentinfo (footer), search, form,<br>complementary. | `<main>` , `<nav>` , `role="search"` |
| **Heading**<br>**structure** | The H1–H6 outline of a page.<br>Screen reader users jump between<br>headings to skim. | H1 "Welcome, …" → H2 "Recent<br>Test Attempts" |
| **Screen reader** | Software that reads the screen<br>aloud and lets blind users navigate<br>with the keyboard. NVDA<br>(Windows, free), JAWS (Windows,<br>paid), VoiceOver (Mac/iOS, built<br>in). | NVDA Elements List ( `NVDA + F7` ) |
| **NVDA key** | The modifier key for NVDA<br>commands, `Insert` by default (or<br>`Caps Lock` ). | `Insert + F7` = Elements List |
| **Page title** | The text in the HTML `<title>`<br>element. It is shown on the<br>browser tab and announced first<br>by screen readers. | "Step 1, Question details \| Create<br>Whiteboard Question \|<br>HackerRank" |
| **Accessible name** | The text assistive technology<br>announces for an element. It<br>comes from visible text, `aria-`<br>`label` , `aria-labelledby` , `alt` ,<br>`<label>` and so on. | `aria-label="Contact us for`<br>`Starter plan"` |
| **aria-label** | An ARIA attribute that gives an<br>element an accessible name<br>directly. *ARIA* (Accessible Rich<br>Internet Applications) is a set of<br>HTML attributes that add<br>accessibility information. | `<a aria-label="Contact us for`<br>`Pro plan">Contact Us</a>` |
| **Link purpose** | Whether the user can tell where a<br>link goes from its text, or from its<br>text plus context. | "View Report" is clear; "Click<br>here" is not. |
| **Label** | The visible text that names a form<br>field. | "First Name", "Contact Number" |
| **Not a blocker /**<br>**product decision** | A finding the team logs but the<br>product owner chose not to fix. It<br>is marked as accepted in the<br>checklist. | Duplicate interview titles |

## 3. In-depth notes

### 3.1 Recap and where we are \[00:00\]

- Last session finished **2.1 Keyboard Accessible** (≈40 min on keyboard navigation). Focus order (2.4.3) and focus visible (2.4.7) were also covered there because they are tested *while* tabbing, so this session skips them `[25:20]` .

- The team works from the **79 - Accessibility Checklist** sheet, and for each row opens the matching axe Auditor checkpoint to read the official methodology.

### 3.2 Guideline 2.2 – Enough Time

**SC 2.2.1 Timing Adjustable (Level A)** `[00:30]`

![Timing Adjustable checkpoint](assets/session-04/s04-p05-img01.png)

> **AI image explanation (PDF page 5):** Deque’s Timing Adjustable guidance says users need a way to turn off, adjust, or extend applicable time limits. The methodology lists these options and exceptions for particular timing situations.

The axe Auditor page for 2.2.1.a. Notice the three acceptable options (turn off, adjust ≥10×, warn

with ≥20 s to extend) and the "Exception" section underneath.

**Rule:** if a page has a time limit, the user must be able to do at least one of these:

1. **Turn off** the limit before meeting it;

2. **Adjust** it over a wide range, at least **10×** the default;

3. Get a **warning** before it expires, with **at least 20 seconds** to extend it through a simple action ("press the space bar"), and be allowed to extend **at least 10** **times**.

**Exceptions:** *real-time* (an auction), *essential* (extending would invalidate the activity), and the *20-hour* exception (limits longer than 20 hours).

**How it applies to HackerRank** `[01:02]` **:** a candidate test has a time limit, but a timed assessment is an **essential** exception. Sathwika also points out that HackerRank has an **Accommodations** feature that lets a recruiter grant extra time, and that a large customer asked for exactly this. That is the accessible answer for candidates with disabilities who need longer.

**How to test**

1. Find every time-out: session expiry, OTP/verification code timers, auto-logout, toast messages that vanish, carousels.

2. **Keyboard only** (no screen reader, as the Auditor notes, because a screen reader can change timing): leave the page idle until the time-out triggers.

3. Check for a warning dialog. Does it receive keyboard focus? Can you extend with one key press? Do you get at least 20 s?

**Pass:** "Your session will expire in 2 minutes. \[Stay signed in\]", the button gets focus and extends the session.

**Fail:** silent logout after 15 minutes of inactivity and the form data is lost.

**Bug report example:** *"\[2.2.1\] Session times out after 15 min with no warning or* *option to extend; unsaved question draft lost."*

> 💡 ⚠ **Note: Toast messages** (snackbars) that disappear after a few
>
> seconds are a classic hidden 2.2.1 issue. A screen reader or magnifier user may never get to read them. The Auditor's note on this page says that if the toast is only informational and the information is available elsewhere it can pass. If it carries the only confirmation or error, it fails.

**SC 2.2.2 Pause, Stop, Hide (Level A)** `[02:30]`

![Pause, Stop, or Hide Content checkpoint](assets/session-04/s04-p07-img01.png)

> **AI image explanation (PDF page 7):** The checkpoint describes moving, blinking, or scrolling content that lasts more than five seconds. It asks testers to verify an applicable mechanism for pausing, stopping, or hiding it.

Checkpoint 2.2.2.a: anything moving, blinking or scrolling for more than 5 seconds, and shown

alongside other content, needs a pause/stop/hide mechanism.

- **Moving, blinking or scrolling** content that (a) starts automatically, (b) lasts **more than 5 seconds** and (c) is shown **in parallel with other content** must have a way to **pause, stop or hide** it.

- **Exception:** a loading spinner or progress animation, where the movement is essential to show that something is happening.

- Examples: news tickers, auto-rotating carousels, animated banners, a marquee announcement bar.

**Test:** load the page and watch for 5+ seconds. Is there a visible, keyboard- reachable Pause/Stop button? Does it actually stop the motion? Does the screen

reader announce it as a button with a clear name ("Pause carousel")?

**SC 2.2.2 (part b) Automatically Updating Content** `[03:10]`

Sathwika explains the difference between the two checkpoints:

- **2.2.2.a** = *decorative/notification style* motion (scrolling messages, blinking banners).

- **2.2.2.b** = *real content* that changes by itself.

Her example `[03:30]` : an interview waiting room says "You are number 7 in the queue", which jumps to 3, then to 32. For a user with a **cognitive disability**, content changing under them is distracting and confusing. The expectation is a mechanism to **pause** the automatic updates, plus a separate in-page **Refresh** button that the user presses when *they* want the latest number `[05:04]` . Chandan asked whether "refresh" meant the browser reload. It does not. It means a dedicated control on the page `[06:08]` .

**Test:** identify auto-updating regions (live dashboards, queue positions, stock tickers, auto-refreshing lists). Check that the user can pause or postpone updates, or set how often they happen. **Exception:** auto-updating that is essential (for example a live auction price).

> 💡 ⚠ **Note:** in WCAG wording, 2.2.2 covers both moving *and* auto-updating
>
> information. Deque splits it into two checkpoints. Separately, if the update is important (e.g. "Your interview is ready"), it should also be announced with an ARIA **live region** (SC 4.1.3 Status Messages), covered in Session 06.

### 3.3 Guideline 2.3 – Seizures

**SC 2.3.1 Three Flashes or Below Threshold (Level A)** `[07:01]`

- A page must not contain anything that **flashes more than three times in any** **one second**, unless the flash is **below the general and red flash thresholds**, i.e. the flashing area is small enough.

- Sathwika opened W3C technique **G176 "Keeping the flashing area small** **enough"** `[08:30]` :

![W3C flashing-area technique](assets/session-04/s04-p09-img01.png)

> **AI image explanation (PDF page 9):** The W3C technique page is titled “G176: Keeping the flashing area small enough” and links to the Three Flashes or Below Threshold criterion. It provides a reference for evaluating flashing content rather than relying on subjective impressions.

G176 explains the "25% of 10 degrees of visual field" rule. At a typical 1024×768 viewing distance that is about 341×256 px, and any single flashing area smaller than about 21,824 px²

passes.

- The maths: the flashing area must be under **25% of any 10° of visual field**. At 1024×768 that is about a **341×256 px** rectangle; G176's simplified rule is that a flash smaller than **21,824 square pixels** (any shape) passes.

- **On HackerRank this has always been Not Applicable** `[08:50]` . Nothing on the product flashes.

**How to test:** look for videos, GIFs, animated ads and blinking alerts. If something flashes rapidly over a big area, use the free **PEAT** (Photosensitive Epilepsy Analysis Tool) from Trace Center, which the Auditor page links. In practice: *any* large rapid flash = fail and Critical severity.

> 💡 ⚠ **Note:** this is one of the few SCs where a failure can physically **harm** a
>
> user (photosensitive epilepsy). Always mark a genuine flash failure as **Critical**, even if it is "just a promo banner".

### 3.4 Guideline 2.4 – Navigable (most bugs live here) \[10:20\]

**SC 2.4.1 Bypass Blocks (Level A): skip navigation, headings or landmarks** `[10:40]`

The Auditor text says **only one** of three options is needed to pass:

1. **Skip link** ("Skip to main content"),

2. **Semantic heading structure** (an H1 at the top of the main content),

3. **Landmarks** (a `<main>` / `role="main"` region).

**HackerRank team rule** `[11:10]` **:** the HRDS (HackerRank Design System) team made the **skip navigation menu mandatory** on every page for consistency, *even* *though* WCAG would accept headings or landmarks alone.

**What it looks like** `[11:50]` **:** from the address bar, the **first Tab** shows a "Skip to:" pop-up with up to four links:

![Skip-navigation menu with Main content focused](assets/session-04/s04-p11-img01.png)

> **AI image explanation (PDF page 11):** A “Skip to” menu appears over the Profile page with Header Navigation, Side Navigation, Main content, and Footer links. Main content has a focus outline, illustrating a way to bypass repeated navigation.

The first Tab stop on a HackerRank work page: "Skip to: Header Navigation · Side Navigation ·

Main content · Footer". "Main content" is focused (blue outline).

![Skip-navigation menu with Header Navigation focused](assets/session-04/s04-p12-img01.png)

> **AI image explanation (PDF page 12):** The same skip menu is visible with focus on Header Navigation. The screenshot supports checking that each skip target can be reached and activated with the keyboard.

Watch the focus outline move to the main region after Enter is pressed on "Main content". That is

the pass condition.

- Press Enter on **Main content**: a blue outline appears around the main region, and the **next Tab** must land *inside* the main content, not back in the header.

- Why it matters `[12:50]` : if a side navigation had 100–200 links, a keyboard user would need hundreds of Tab presses to reach the form.

- Expected options: **Header navigation, Main content, Footer** always; **Side** **navigation** only where the page has one (e.g. Settings) `[13:07]` , `[15:06]` .

- Q&A: Chandan noticed not all pages have the same options. Rule: header, main and footer are **mandatory**, side navigation only **if applicable**. A missing skip menu on a page is an accessibility issue. Sathwika noted the Tests page arguably should have side navigation, but some teams skipped it.

**Testing the alternative options with NVDA** `[15:30]` (Windows only. The team uses **LambdaTest** cloud Windows machines, but notes that NVDA's Elements List cannot be checked properly there):

1. Open the page in Chrome with **NVDA** running.

2. Press `NVDA + F7` ( `Insert + F7` ) to open the **Elements List**.

3. Choose **Headings**: check that the indentation (H1 &gt; H2 &gt; H3) makes sense and that there is a heading at the top of the main content.

4. Choose **Landmarks**: check banner, navigation, main and contentinfo, and that a **main** landmark exists.

![Screen-reader Elements List showing headings](assets/session-04/s04-p13-img01.png)

> **AI image explanation (PDF page 13):** Deque’s methodology includes an NVDA Elements List set to Headings. It demonstrates inspecting semantic headings and using them to jump directly to the main content.

NVDA's Elements List (Insert+F7) in Headings mode, as shown in the Auditor's methodology. The

indentation shows the heading levels.

![Screen-reader Elements List showing landmarks](assets/session-04/s04-p14-img01.png)

> **AI image explanation (PDF page 14):** The NVDA Elements List is set to Landmarks, including banner, navigation, and main. The guidance uses the main landmark as another route past repeated content.

Landmarks mode: banner › search, navigation, main › navigation… You must judge whether this

structure makes sense for the page.

**Judging headings semantically** `[17:40]` **:** on the HackerRank Home page the H1 is "Welcome, &lt;name&gt;!" and the H2s are "Recent Test Attempts", "Completed Interviews" and "Share Your Feedback". Each H2 introduces a block, so it is a correct heading. If a tab label such as **"My Interviews"** were coded as an H2, that would be a violation: it is not a heading for a block, it is a control.

![Heading-level overlays on the home dashboard](assets/session-04/s04-p15-img01.png)

> **AI image explanation (PDF page 15):** An accessibility overlay labels the welcome heading H1 and the dashboard-card headings H2. It makes the page’s heading hierarchy visible for comparison with its structure and reading order.

Heading badges (H1 blue, H2 pink) drawn by Accessibility Insights for Web. Ask of every badge:

"Is this really the title of the section below it?"

**SC 2.4.1 / 4.1.2 "Titles on Frames"** `[19:20]`

The Auditor marks this checkpoint as **deprecated**: it is now covered by another SC, so it is skipped.

> 💡 ⚠ **Note:** frames ( `<iframe>` ) still need a `title` attribute. It is now tested
>
> under **4.1.2 Name, Role, Value** (axe rule `frame-title` ). If you see an embedded video or code editor iframe, check that its title is meaningful ("Code editor", not "iframe1").

**SC 2.4.2 Page Titled (Level A)** `[19:40]`

Two rules: the title must be **informative** (it describes the content currently shown) and **unique** (it differs from other pages and steps).

**How to check:** hover over the browser tab to see the tooltip, or inspect `<title>` in the `<head>` with DevTools.

![Whiteboard-question page and browser-tab title](assets/session-04/s04-p16-img01.png)

> **AI image explanation (PDF page 16):** The Create Whiteboard Question page is open, and the browser’s tab tooltip displays a title identifying the question-details step. This illustrates checking that a page title describes the current purpose or location.

Hovering the tab shows the page title. Step 1 says "Step 1, Question details"; step 2 says "Step 2,

Whiteboard Settings", so each is unique even within one flow.

- **Create Whiteboard Question** `[20:30]` : step 1 is titled "Step 1, Question details | Create Whiteboard Question | HackerRank" and step 2 "Step 2, …Whiteboard Settings". If both were just "Whiteboard question creation", it would **fail**. Whenever the content changes significantly, even when the URL or only part of the page changes, the title must follow.

- **Interview templates** `[22:20]` : each template's title includes the template name ("Back-End Developer Interview Template | HackerRank", "Anupam Interview Template | HackerRank").

- **Edge case Q&A** `[23:00]–[25:20]` **:** two templates with the *same user-chosen* *name* will have identical titles. The team accepted this as a pass: the title already includes the name, and product cannot prevent users from duplicating

names. The concern was raised and the product team decided against further changes.

**Pass:** `Interviews | HackerRank` , `Profile Settings | HackerRank` . **Fail:** every page titled `HackerRank` , or a modal step change with no title update in an SPA (single-page application).

**SC 2.4.3 Focus Order & 2.4.7 Focus Visible** `[25:20]`

Covered in the keyboard session (Session 03). Tested while tabbing.

**SC 2.4.4 Link Purpose (In Context) (Level A)** `[25:40]`

- **Rule:** the purpose of each link must be clear from the **link text alone**, *or* from the link text plus its **programmatic context**: the same sentence, paragraph, list item, table cell or table header, or ARIA such as `aria-label` / `aria-labelledby` / `aria-describedby` .

- **Interview list** `[26:00]` **:** "View Report" says where it goes. Text such as "Link", "Click here" or "More" fails.

- **Accepted exception** `[27:06]` **:** in the interviews table the Link column shows raw short URLs ( `https://hr.gs/…` ). The team raised it as a violation; product decided not to change it, so it is marked accepted ("not a blocker"). In a strict audit this would be a fail.

**Pricing page: identical text, different destinations** `[27:50]` **.** [hackerrank.com/pricing](<http://hackerrank.com/pricing>) has **three "Contact Us" buttons** (Starter, Pro, Custom) that go to different URLs. A screen reader user tabbing or listing links would hear "Contact us, Contact us, Contact us". Check in DevTools that each has a distinguishing accessible name:

![Repeated Contact Us links inspected in context](assets/session-04/s04-p18-img01.png)

> **AI image explanation (PDF page 18):** Three pricing cards contain visually similar Contact Us links, while DevTools highlights one link’s markup and aria-label. The example concerns whether accessible names distinguish the relevant plan or destination.

The Starter "Contact Us" link carries `aria-label="Contact us for Starter plan"` . The others say "…for

Pro plan" and "…for Custom plan", so the destinations can be told apart.

![Pricing links and page source inspection](assets/session-04/s04-p19-img01.png)

> **AI image explanation (PDF page 19):** The pricing cards remain visible above DevTools after following or inspecting a Contact Us destination. It provides context for checking the destination and purpose of repeated link text.

Right-click → Inspect on each "Contact Us" and read the `aria-label` in the Elements panel.

**Recap** `[30:01]` **:** if purpose is clear from the text alone, pass. If the user needs surrounding context, also inspect or use a screen reader to confirm that the accessible names differ for different destinations.

> 💡 ⚠ **Note:** when you use `aria-label` on a link or button that has visible
>
> text, the label must **contain the visible text** ("Contact us for Starter plan" contains "Contact Us"). Otherwise speech-input users saying "click Contact Us" fail: **SC 2.5.3 Label in Name (A)**. The pricing page does this correctly.

**SC 2.4.5 Multiple Ways (Level AA)** `[30:40]`

- **Rule:** there must be **more than one way** to find a page within the site, **except** pages that are the result of, or a step in, a process (checkout step 2, a form confirmation).

- It is a **site-level** checkpoint: check it once, not per page `[30:50]` .

- Sathwika used the BOIA (Bureau of Internet Accessibility) explainer `[32:05]` :

![Multiple Ways explanation and examples](assets/session-04/s04-p20-img01.png)

> **AI image explanation (PDF page 20):** An accessibility reference page quotes the Multiple Ways requirement and lists approaches such as a sitemap, search, lists of pages, and navigation links. The visible text also notes an exception for pages within a process.

Five accepted ways: site map / table of contents, search, list of all pages on the home page (small sites), `<link&gt;` relations between pages, and a link to all pages on each page (global

navigation). Any two are enough.

1. A **site map or table of contents** (Deque's own docs have one),

2. A **search** function (e.g. the Playwright or Serenity docs),

3. For a **small site**, a list of all pages on the **home page**,

4. `<link>` **elements** linking home page, sub-pages and sequential pages. Sathwika didn't remember the context; see the note below.

5. A **link to all pages on each page** (the global navigation bar).

**HackerRank verdict** `[36:00]` **,** `[42:00]` **:** Deque considered HackerRank for Work a *small site*. It passes through **#3** (Home lists every product) and **#5** (the top nav, Candidates · Tests · Interviews · Library, is on every page). Pages such as an individual **template** with no top nav are acceptable because they are the result of

an action, not a destination `[43:06]` . Rule of thumb: first identify the important flows, then check them.

Chandan asked whether question creation through two routes (Tests and Library) is covered by automation. No, Multiple Ways is **manual only** `[33:05]` .

> 💡 ⚠ **Note on option 4:** this is WCAG technique **H59**: `<link rel="next">` ,
>
> `rel="prev"` , `rel="index"` in the `<head>` . Browsers barely expose these, so in practice testers rely on navigation + search + site map. It is fine to ignore #4.

**SC 2.4.6 Headings and Labels (Level AA)** `[36:20]`

The Auditor splits this into **Descriptive Headings** and **Descriptive Labels**.

**Descriptive Headings.** Use **Accessibility Insights for Web** → **Ad hoc tools** → **Headings** to draw a badge on every heading:

![Accessibility Insights inspection options](assets/session-04/s04-p21-img01.png)

> **AI image explanation (PDF page 21):** The extension popup offers checks for colour, headings, accessible names, landmarks, tab stops, and items needing review. It shows the available overlays used in the navigation demonstration.

The Accessibility Insights launch pad (ad hoc tools). Switch on Headings to label every H1–H6 on

the page.

![Interview-list loading state](assets/session-04/s04-p22-img01.png)

> **AI image explanation (PDF page 22):** The interview table is temporarily empty and displays “Loading...” under its headers. This is a transitional state to consider while checking navigation and page updates.

One click and every heading is outlined with its level, which is faster than reading the DOM.

- **Test:** every heading must describe the section it introduces. The example `[38:06]` : on Profile settings, if "Personal Info" and an address section were both titled just "Info", that **fails**; they should be "Personal Info" and "Address Info".

- Deque's notes: the checkpoint does *not* require headings (missing ones belong to 1.3.1); proper markup is 1.3.1; an empty heading is not a 2.4.6 failure (it is 1.3.1).

**Descriptive Labels** `[39:50]` **.** Form-field labels must describe the expected input.

![Personal Info section marked as H2](assets/session-04/s04-p23-img01.png)

> **AI image explanation (PDF page 23):** A heading overlay highlights Personal Info as H2 on the Profile form. It illustrates comparing the visible section label with its semantic heading level.

The Personal Info H2 plus labels such as First Name / Last Name / Display Name pass. "Name,

Name, Name" or "Number 1 / Number 2" would fail.

- A pass is "Telephone number" / "Office number". A fail is "Number 1" / "Number 2", "Address 1", or "Name / Name / Name".

> 💡 ⚠ **Note:** 2.4.6 only asks that the headings and labels that exist are
>
> *descriptive*. Whether a field *has* a label at all is **3.3.2 Labels or** **Instructions (A)** and **1.3.1**. Whether the label is programmatically tied to the input is **1.3.1 / 4.1.2**. Log each defect under the right SC.

### 3.5 Wrap-up \[41:00\]

Sections 2.2, 2.3 and 2.4 are done. The next session (Wednesday) continues with 3.x. Badri's question about whether the header navigation covers "link to every page" is answered yes: points 3 and 5 of Multiple Ways `[42:00]` .

## 4. Tools shown in this session

| Tool | What it is | Where in the video |
| --- | --- | --- |
| **Deque axe Auditor** | Web app for guided manual<br>WCAG audits; each checkpoint<br>has Overview, Testing<br>Methodology, Exceptions | Whole session<br>( `axeauditor.dequecloud.com` ) |
| **79 Accessibility**<br>**Checklist (Google**<br>**Sheet)** | Team checklist; one row per<br>checkpoint with Pass/Fail | `[00:00]` , `[14:04]` |
| **NVDA Elements List** | Screen reader dialog that lists<br>headings, links and landmarks | Screenshots in Auditor `[16:05]` |
| **LambdaTest** | Cloud Windows/browser<br>machines (used because team<br>members are on Mac) | Mentioned `[16:05]` |
| **Browser tab tooltip /**<br>**Chrome DevTools** | Page title check; inspect `aria-`<br>`label` | `[20:30]` , `[29:04]` |
| **Accessibility Insights**<br>**for Web** | Microsoft extension, Headings<br>ad hoc tool | `[36:30]` |
| **W3C Techniques**<br>**(G176)** and **BOIA**<br>explainer | Reference pages | `[08:30]` , `[32:05]` |
| ANDI / Paul Adam<br>bookmarklets, Web<br>Developer extension | Listed in the Auditor's<br>"recommended tools" (not<br>demoed) | `[15:30]` |

**Deque axe Auditor** *(from the video)*

1. Open the audit project → **Test Run Overview** → page (e.g. *Candidates Listing*) → **Checkpoint Tests**.

2. Use the left tree (1.1 Text Alternatives … 4.1 Compatible) or **Previous / Next** to move between checkpoints ("Checkpoint 43 of 79").

3. Read **Overview** → **Testing Methodology** → **Desktop Web** → **Exception**, then mark the checkpoint Passed/Failed. *(General)* axe Auditor is a paid Deque product; you need an account from your organisation. For free self-study use the WCAG Quick Reference and Accessibility Insights' Assessment mode.

**NVDA Elements List** *(general; Windows)*: install NVDA from [https://www.nvaccess.org/download/](<https://www.nvaccess.org/download/>) (details in the **Tools guide** §2.1) → open Chrome → `Insert + F7` → choose Links / Headings / Landmarks (alt+K / alt+H / alt+D) → Tab to the tree to review. On Mac, VoiceOver's equivalent is the **Rotor** ( `Ctrl + Option + U` ). **Accessibility Insights for Web** *(video + general)*: install from the Chrome Web Store (see **Tools guide** §6) → click the icon → **Ad hoc tools** → toggle **Headings** *(video)*. Also try **Landmarks** and **Tab stops** *(general)*.

**Chrome DevTools** *(video)*: right-click the element → **Inspect** → read `aria-label` in the Elements panel. *(General)* Better: open the **Accessibility** pane on the right to see the *computed* name.

**Checking the page title** *(video)*: hover the browser tab. *(General)* or in the DevTools Console run `document.title` .

## 5. How to test it yourself – step-by-step checklist

**2.2 Enough Time**

List every timer, session time-out, auto-dismissing toast and auto-rotating component.

Keyboard only: leave the page idle. Is there a warning with ≥20 s and a one- key "extend"?

Does any motion last over 5 s? Is there a Pause/Stop/Hide button that is reachable and named?

Does any content auto-update? Can the user pause it or control how often it updates?

**2.3 Seizures**

Any flashing more than 3 times a second over a large area? If unsure, run PEAT on a recording.

**2.4 Navigable**

Click in the address bar, press Tab once: is a **Skip to** link/menu shown and visible?

Activate "Main content": does the next Tab land inside the main region?

(HackerRank rule) Header, Main, Footer present; Side navigation where there is a side nav.

NVDA `Insert+F7` (or VoiceOver Rotor / HeadingsMap): one logical H1, sensible nesting, a `main` landmark.

Hover the tab: is the title informative and unique, and does it update for each step/modal flow?

Every link: is the purpose clear from its text, or from its context? Same text with different destinations needs different accessible names.

(Once per site) At least two of: nav on every page, search, site map, home page listing.

Accessibility Insights → Headings: every heading describes its section; no duplicate vague headings.

Every form label describes the expected input (no "Field 1", "Name" ×3).

## 6. Common bugs & how to log them

| Issue | WCAG SC | Severity | Sample bug title |
| --- | --- | --- | --- |
| Session expires<br>silently, data lost | 2.2.1 (A) | Critical | `[2.2.1] Interviews: session`<br>`times out after 30 min`<br>`without warning or extend`<br>`option` |
| Error/success toast<br>disappears in 3 s | 2.2.1 (A) | Serious | `[2.2.1] Settings: "Saved"`<br>`toast auto-dismisses in 3 s;`<br>`cannot be read by`<br>`SR/magnifier users` |
| Auto-rotating<br>carousel with no<br>pause | 2.2.2 (A) | Serious | `[2.2.2] Home: promo`<br>`carousel auto-advances every`<br>`4 s with no pause control` |
| Live list re-sorts<br>itself every few<br>seconds | 2.2.2 (A) | Moderate | `[2.2.2] Queue page:`<br>`position updates`<br>`automatically with no`<br>`pause/refresh control` |
| Large banner flashes<br>quickly | 2.3.1 (A) | Critical | `[2.3.1] Landing: hero`<br>`banner flashes ~5×/s over`<br>`full width` |
| No skip link / skip<br>link not first Tab | 2.4.1 (A) | Serious | `[2.4.1] Tests page: Skip to`<br>`menu missing; 40 Tab presses`<br>`to reach main content` |
| Skip link goes<br>nowhere (focus<br>stays in header) | 2.4.1 (A) | Serious | `[2.4.1] Settings: "Main`<br>`content" skip link does not`<br>`move focus to main region` |
| Missing side-<br>navigation skip<br>option (HR rule) | 2.4.1 (A) / best<br>practice | Minor | `[2.4.1] Settings: Skip to`<br>`menu lacks "Side navigation"`<br>`option` |
| Same title for every<br>page/step | 2.4.2 (A) | Moderate | `[2.4.2] Create question:`<br>`Step 1 and Step 2 both`<br>`titled "HackerRank"` |
| "Click here" / "More"<br>links | 2.4.4 (A) | Moderate | `[2.4.4] Library: "More"`<br>`links do not indicate which`<br>`question they open` |
| Identical link text,<br>different destinations | 2.4.4 (A) | Moderate | `[2.4.4] Pricing: three`<br>`"Contact Us" links announce`<br>`identically; no`<br>`distinguishing aria-label` |
| Tab label coded as<br>heading | 1.3.1 (A) | Moderate | `[1.3.1] Interviews: "My`<br>`Interviews" tab is marked up`<br>`as H2` |
| Two sections<br>headed "Info" | 2.4.6 (AA) | Moderate | `[2.4.6] Profile: sections`<br>`"Info" and "Info" are not`<br>`descriptive` |
| Labels "Number 1 /<br>Number 2" | 2.4.6 (AA) | Moderate | `[2.4.6] Contact form: field`<br>`labels "Number 1"/"Number 2"`<br>`do not describe expected`<br>`input` |

Each bug should include: page URL, steps, **Actual** vs **Expected**, the WCAG SC + level, user impact ("keyboard users must press Tab 40 times"), a screenshot or recording, and a suggested fix (e.g. "Add `<a href="#main" class="skip-link">Skip to` `main content</a>` as first focusable element"). See **00 Start Here §8** for the full bug template.

## 7. Interview / revision questions

1. **A timed coding test has no "extend time" option. Is that a 2.2.1 failure?** No. It falls under the *essential* exception. The accessible route is an accommodation (extra time granted in advance), which HackerRank offers.

2. **Name the three ways to satisfy 2.2.1.** Turn off, adjust (≥10× the default), or warn with ≥20 s to extend by a simple action (at least 10 extensions).

3. **What triggers 2.2.2?** Moving, blinking or scrolling content that starts automatically, lasts more than 5 s and is shown alongside other content. It needs pause/stop/hide. Auto-updating content needs pause or control over update frequency.

4. **What is the flash threshold?** No more than 3 flashes in any one second, unless the flashing area is below the threshold (about 25% of 10° visual field, ~21,824 px² at 1024×768).

5. **To pass 2.4.1, do you need a skip link, headings and landmarks?** Any **one** passes WCAG. HackerRank's own standard additionally makes the skip menu mandatory.

6. **How do you verify a skip link works?** Tab once from the address bar, check it is visible, press Enter, then press Tab again: focus must be inside the main content.

7. **Two steps of a wizard share the same** `<title>` **. Which SC and level?** 2.4.2 Page Titled, Level A. Titles must be informative and unique.

8. **Three "Contact Us" buttons go to different pages. How should they be** **fixed?** Give each a distinct accessible name that contains the visible text, e.g. `aria-label="Contact us for Pro plan"` (2.4.4, plus 2.5.3 Label in Name).

9. **What is the level of Multiple Ways, and which pages are exempt?** AA. Pages that are a step in, or the result of, a process.

10. **A form has no labels at all. Is that 2.4.6?** No. 2.4.6 checks that existing labels

and headings are *descriptive*. Missing labels are 3.3.2 / 1.3.1 / 4.1.2.

## 8. 🧪 Hands-on task

**Objective:** run the 2.2 / 2.4 checks from this session on one deliberately inaccessible site and one real site, and log the findings in bug format.

**Sites**

- W3C *Before and After* demo (inaccessible version): [https://www.w3.org/WAI/demos/bad/before/home.html](<https://www.w3.org/WAI/demos/bad/before/home.html>) (compare with [https://www.w3.org/WAI/demos/bad/after/home.html](<https://www.w3.org/WAI/demos/bad/after/home.html>))

- Deque's Mars Commuter demo: [https://dequeuniversity.com/demo/mars/](<https://dequeuniversity.com/demo/mars/>)

- A real site: [https://www.bbc.com/](<https://www.bbc.com/>) and [https://www.hackerrank.com/pricing](<https://www.hackerrank.com/pricing>) (for link purpose)

**Tools:** Chrome, keyboard, Accessibility Insights for Web (Headings, Landmarks), Chrome DevTools, NVDA (Windows) or VoiceOver Rotor `Ctrl+Option+U` (Mac). See the **Tools guide**.

**Steps**

1. **Skip link (2.4.1):** on each site, click the address bar and press Tab once. Record whether a skip link appears, whether it is visible, and where focus goes after you activate it and press Tab again.

2. **Headings & landmarks (2.4.1 / 1.3.1 / 2.4.6):** toggle Accessibility Insights → Headings, then Landmarks. Screenshot each. Note any missing H1, skipped levels, vague headings or missing `main` .

3. **Page titles (2.4.2):** on W3C *before*, open Home, News, Tickets and Survey. Write down each `<title>` (hover the tab or run `document.title` ). Are they unique and informative?

4. **Link purpose (2.4.4):** find links reading "click here", "more", "read more" or icon-only links. On [hackerrank.com/pricing](<http://hackerrank.com/pricing>), inspect the three "Contact Us" links and write down their `aria-label` s.

5. **Moving content (2.2.2):** on BBC or Mars, find a carousel or auto-updating region. Is there a pause control? Is it keyboard reachable?

6. **Time limits (2.2.1):** on Mars, look for any timed content or modal. Wait on the page for 5 minutes and record what happens.

7. **Multiple ways (2.4.5):** for each site, list which of the five ways exist (nav, search, site map…).

**What to look for / hints:** on W3C *before*, expect generic or non-unique titles, "click here" links, no skip link and headings faked with styled text. The *after* version fixes these, so compare them. On Mars, expect skip-link and heading- structure issues and a carousel. On HackerRank pricing, expect the three Contact Us links to **pass** thanks to distinct aria-labels.

**Deliverable:** a table with the columns `Site | Page | Issue | WCAG SC + Level | Severity |` `Steps | Actual | Expected | Screenshot` , with at least **8 issues**, plus one "pass" observation per SC (2.2.1, 2.2.2, 2.4.1, 2.4.2, 2.4.4, 2.4.5, 2.4.6).

**Time:** about 90 minutes.

✅ **You are done when…** you can explain, for each of the seven SCs, one pass and one fail you personally observed. Your bug titles follow `[SC] Page: problem` , and each has an Expected that a developer could implement.

## 9. Key takeaways

- **Time limits** need turn off / adjust / extend options unless they are real-time or essential. Timed tests are essential; accommodations provide the accessible route.

- **Motion over 5 s** needs pause/stop/hide; **auto-updating content** needs user control. Don't forget auto-dismissing toasts.

- **Flashing** more than 3×/s over a large area is a Critical, potentially harmful failure. On HackerRank it is N/A.

- **2.4.1** passes with a skip link *or* headings *or* landmarks, but HackerRank requires the **Skip to** menu (Header, Main, Footer, plus Side nav where present), and it must really move focus.

- **Page titles** must be informative and unique for each page *and each step*. Check by hovering the tab.

- **Links** with the same text but different destinations need distinct accessible names that include the visible text.

- **Multiple ways** is a site-level AA check; any two of the five methods pass.

- **2.4.6** is about *descriptive* headings and labels. Log missing labels and markup issues under 3.3.2 / 1.3.1 instead.
