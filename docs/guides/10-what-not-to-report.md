# What not to report

| You notice | Why it is not a failure |
| --- | --- |
| VoiceOver and NVDA use a different order of name, role, state, and value | Only missing or wrong parts count |
| VoiceOver suggests Control+Option+Space | That is its own command. Check that Enter or Space works |
| A sentence is read in several parts | Every word can be reached |
| A placeholder is not spoken | It is optional when there is a real label |
| Tab reaches options in a dropdown | WCAG accepts it. Arrow keys are a best practice |
| Tab stays inside an open modal dialog | That is correct. It is a trap only if nothing closes the dialog |
| Focus starts on Cancel in a delete dialog | The ARIA practices recommend it |
| A heading level is skipped | It fails only if the structure becomes misleading |
| A table has no `scope` | Simple tables do not need it |
| "Click here" inside a sentence that explains it | The context counts. It is still poor link text |
| A menu opens when its trigger gets focus | That is not a change of context. It still needs a state and Escape |
| A tooltip appears on focus | That is required |
| Returning to a table puts focus on another row | That is acceptable |
| A disabled button takes focus and is announced as unavailable | WCAG accepts it, and some people find the control that way |
| The code order differs from the layout, but the meaning is the same | 1.3.2 is about meaning |
| A spacer image has `alt=""` | That is correct |
| Axe reports parsing errors or duplicate `id` values | WCAG 2.2 removed 4.1.1. Report the effect, such as a wrong name, under 1.3.1 or 4.1.2 |

Also do not report a finding that you could not reproduce, an announcement that was not captured, or a violation copied from an earlier report without a new test.
