# Accuracy and limits

Measured on 19 December 2026 with Chromium and VoiceOver. Measure again after larger changes.

## Faults found

| Set | Axe-core alone | With this project |
| --- | --- | --- |
| W3C ACT cases, first run, not used for tuning | 114 of 209 | 141 of 209 |
| UK government tool audit, first run | 27 of 65 | 44 of 65 |
| UK government tool audit, after adding rules for it | 27 of 65 | 58 of 65 |

Expect about two thirds of the faults on a new page. The last row shows that the added rules work. It is not a measure for unknown pages.

## Speech compared with people

Measured on 19 December 2026 with the [accuracy run](../11-accuracy-and-ai.md) on GitHub's macOS and Windows runners, against final W3C ARIA-AT results for every Tab and Shift+Tab scenario.

| Measure | NVDA, 91 scenarios from 28 plans | VoiceOver, 83 scenarios from 26 plans |
| --- | --- | --- |
| Speech captured | 100% | 100% |
| Words of the human output also captured | 99% | 94% |
| Scenarios with at least 80% of those words | 96% | 86% |
| Phrase checks that agree with the person, on their own output | 98% of 384 | 94% of 344 |
| Phrase checks that agree with the person, on the automated capture | 98% of 384 | 89% of 344 |

Most VoiceOver differences come from the browser. ARIA-AT used Safari, and in Chromium VoiceOver left out group and tab list names, such as "Sandwich Condiments", and added list sizes. Most remaining disagreements are human results that do not match the recorded output, so the true agreement is slightly higher. Assertions that phrase checks cannot decide, such as mode switches, were not counted.

## Correct results

- In a check with real speech on 17 websites, 24 of 31 reported failures were clearly audible. In 5 others the visible text was still spoken, so they mainly affect voice control. In 2, VoiceOver said something useful although the label was missing.
- The custom rules wrongly failed none of 418 correct W3C cases after fixes. The first run wrongly failed 3.
- About 6 in 10 of the "needs review" and best practice items checked by ear were useful. That was a judgment by one reviewer.

These figures are from before the keyboard pass was added.

## Lessons

- Test on pages that were not used to write the rule. Each new site exposed mistakes that the fixtures hid.
- Content in a scrolling panel is visible to people even when it is below the window.
- Pages render after the load event. Wait until the page is quiet.
- React keeps click handlers in its own properties, not on the element.
- Pressing a cookie button moves focus. Reload before a keyboard check.
- A missing capture is not a fault of the website.
- Silence from the tool is not a pass.

## What needs a person

Whether text matches its image, whether names, headings, and titles are descriptive, whether a different reading order changes the meaning, captions and transcripts, color as the only cue, zoom and reflow, timing, and gestures. NVDA reads whole pages on Windows, but gives no positions, so check the reading order of layouts with VoiceOver or by hand.
