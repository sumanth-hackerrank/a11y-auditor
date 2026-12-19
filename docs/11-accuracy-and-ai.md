# 11. Measure accuracy and use the AI checks

## Compare with what people heard

The [W3C ARIA-AT project](https://aria-at.w3.org) has people run test pages with real screen readers and record what was spoken, then judge each expectation, such as "Role 'checkbox' is conveyed". `npm run aria-at` repeats every Tab and Shift+Tab scenario that has a final human result, with this project's own speech capture, and compares:

- **Capture**: how many words of the human output the automated capture also holds.
- **Phrase checks on the human output**: the same kind of phrase matching that this project uses for control checks, applied to what the person heard. This shows how good phrase matching is as a judge, apart from the capture.
- **Phrase checks on the capture**: the whole automated path against the human verdict.
- **AI checks on the capture**: the same, with the AI judge below, when it is set up.

```sh
git clone https://github.com/w3c/aria-at ../aria-at
npm run aria-at -- --aria-at ../aria-at --plans checkbox,switch
```

Run it on a Mac with VoiceOver or on Windows with NVDA, set up as in [step 1](01-setup.md). `--at` chooses the reader when the platform does not, `--limit` runs fewer scenarios, and `--reports` replays results saved earlier with `--save-reports`. The run writes `results/aria-at/<reader>.json` and a Markdown table, and adds the table to the job summary in GitHub Actions.

The [Screen reader accuracy workflow](../.github/workflows/screen-reader-accuracy.yml) runs it on both readers for pull requests that change the code, every Monday, and on demand. It pins the ARIA-AT tests to one commit, so numbers stay comparable. Update `ARIA_AT_REF` to measure newer tests.

### Limits

- Only Tab and Shift+Tab scenarios are compared. Browse-mode and VoiceOver cursor commands are not.
- The automation uses Chromium. ARIA-AT's NVDA results use Chrome, and most of its VoiceOver results use Safari, so some VoiceOver differences come from the browser.
- VoiceOver usage hints, such as "You are currently on a button", are left out of the comparison.
- Assertions about mode switches and the ability to edit text are not judged by phrase checks.

## AI checks

The AI checks are optional. They use the [AI SDK](https://ai-sdk.dev) through the AI Gateway, like plan drafting. Set `AI_GATEWAY_API_KEY` and `A11Y_JUDGE_MODEL` to a gateway provider/model ID that supports structured output. Only announcement text and expectations are sent, never page content, screenshots, or credentials.

| Recipe | What it does | Where |
| --- | --- | --- |
| Judge speech | Decides for each expectation whether an announcement conveys it, accepting each reader's own wording, such as "tick box" | `judgeSpeech` in `src/ai-recipes.mjs` |
| Review an announcement | Says whether someone who cannot see the page could tell what a control is and does, lists problems, and suggests a better announcement | `reviewAnnouncement` |
| Review a report | Runs both on the speech checks of a saved audit report and adds `aiReview` to each | `npm run ai-review -- results/nvda.json` |

An AI answer never changes a result. It is a second opinion for the person who reviews an inconclusive or failed check. The accuracy run measures how often the judge agrees with the people who recorded ARIA-AT results, so you can decide how far to trust it.

In GitHub Actions, add the repository secret `AI_GATEWAY_API_KEY` and the variable `A11Y_JUDGE_MODEL` to include the AI checks in the accuracy run.
