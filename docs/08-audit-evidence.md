# 8. Audit evidence and coverage limits

| Review items | Result |
| --- | --- |
| 1, 4–8 | Required checkpoints govern the overall result. A control must have a focus target, stable focus, computed semantics, and matching speech within one phrase. Dependent actions stop when focus cannot be verified. The reader is probed per case and after uncertain readings. |
| 2–3 | VoiceOver AppleScript samples the latest phrase. It can miss intervening speech or be unable to distinguish a repeated phrase from stale output. Missing or ambiguous speech is inconclusive. Guidepup command batches are split into phrase candidates for conservative matching. |
| 9–13 | Added explicit keyboard, focus indicator, exit, and linked error checks. The focus path supports frames and open shadow roots. Guidepup exposes virtual heading, landmark, and adjacent-item commands. Repeated visible status text can pass when a new update and announcement are observed. |
| 14–17 | Discovery supports a larger configurable Tab budget, termination evidence, focus-cycle review, and ordered interactions across multiple states. Native full-page coverage, closed shadow roots, Safari, and the Windows reader/browser pairing require separate validation. |
| 18–22 | Screenshots are scoped to a run. The portable ZIP includes Excel and its linked images. Reports include accessible snapshots. Best-practice findings are advisories. Restricted evidence omits screenshots and page text. |
| 23–25 | AI plans remain drafts pending source-based human review. Timing is configurable. Regression cases exercise transient focus, guarded activation, nested focus, repeated status text, interrupted speech capture, report packaging, and separate authenticated roles. |

The suite is intended for documented, repeatable regression checks. A pass covers the declared scope of the authored journey. The workbook includes findings and advisories, while blocked, incomplete, and inconclusive evidence remains visible in the HTML and JSON.
