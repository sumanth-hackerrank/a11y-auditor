# Architecture

```mermaid
flowchart TD
  url[Website URL] --> discover[discover: scans without sound]
  url --> order[reading-order: reads the page aloud]
  case[Test case file: expected focus and speech] --> audit[audit and suite: check expected steps]
  discover --> browser[Playwright with Chromium]
  order --> browser
  audit --> browser
  browser --> silent
  browser --> speech
  subgraph silent[Silent checks]
    axe[axe-core]
    rules[Custom screen reader rules]
    keyboard[Keyboard pass]
    interact[Interaction check, opt-in]
  end
  subgraph speech[Real screen readers]
    voiceover[VoiceOver through AppleScript]
    nvda[NVDA through Guidepup, tested on the sample page only]
  end
  browser --> map[Full-page focus order map]
  map --> sequence[Direction and context checks]
  silent --> findings[Findings and screenshots]
  speech --> findings
  sequence --> findings
  findings -. optional .-> ai[AI second opinion and vision check]
  map -. views around each step .-> ai
  ai -. advisory .-> findings
  findings --> html[HTML]
  findings --> excel[Excel]
  findings --> json[JSON]
  findings --> zip[ZIP with images]
```

| Part | Uses | Files |
| --- | --- | --- |
| Browser control | Playwright. Chromium by default, Firefox and WebKit as options | `src/discover.mjs`, `src/audit.mjs` |
| Standard rules | axe-core | `src/discover.mjs` |
| Screen reader rules | JavaScript in the page, with axe-core's name and role calculation | `src/speech-scan.mjs`, `src/speech-rules.mjs` |
| Keyboard pass | Playwright key presses and screenshots | `src/keyboard.mjs` |
| Menus, dialogs, forms | Playwright, with outgoing changes blocked | `src/interact.mjs` |
| VoiceOver | macOS AppleScript | `src/screen-readers.mjs`, `src/reading-order.mjs` |
| NVDA | Guidepup on Windows | `src/screen-readers.mjs`, `src/reading-order.mjs` |
| Accuracy | W3C ARIA-AT human results, compared on macOS and Windows runners | `src/aria-at.mjs` |
| Cookies and permissions | Playwright, with a simulated camera and microphone in Chromium | `src/consent.mjs` |
| Screenshots | Playwright and a small PNG writer for the borders | `src/capture.mjs`, `src/png.mjs` |
| Focus order map | Full-page screenshot with numbered frames and arrows | `src/focus-map.mjs` |
| Sequence checks | Element positions and the page, compared step by step | `src/sequence.mjs`, `src/order.mjs` |
| AI checks | AI SDK with free providers, or an installed CLI; cache, batching, and parallel calls | `src/ai-models.mjs`, `src/ai-recipes.mjs`, `src/vision.mjs` |
| Reports | HTML, `xlsx-populate` for Excel, `jszip` for ZIP | `src/reporting.mjs`, `src/violations.mjs`, `src/bundle.mjs` |
| Test case drafts | AI SDK, optional. A person must review each draft | `src/plan.mjs`, `src/planner.mjs` |
| AI checks | AI SDK, optional. Second opinions on announcements | `src/ai-recipes.mjs`, `src/ai-review.mjs` |

Scripts decide the results. An AI review can be added to a saved report, but it never changes a result.
