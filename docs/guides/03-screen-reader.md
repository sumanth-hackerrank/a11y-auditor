# Screen reader

Checkpoints 4.1.2.a to 4.1.2.c, 2.5.3.a, 2.4.6.b, 1.3.1.a, and 3.3.2.a. Deque requires a screen reader for all 4.1.2 checkpoints and for 4.1.3.a.

## Choose a screen reader

| Screen reader | Use |
| --- | --- |
| VoiceOver on macOS | Daily testing. If something sounds odd in Chrome, check Safari before you log it |
| NVDA on Windows with Chrome | Status messages and Windows users. A real Windows computer is more reliable than a cloud session, where the Insert key may not work |
| JAWS | When a customer reports an issue with it |

VoiceOver: Command+F5 turns it on or off. Control stops speech. Control+Option+Right moves to the next item. Control+Option+A reads everything. Control+Option+U opens the rotor. The caption panel shows the spoken text.

## Focus mode: what each control announces

Press Tab to each control. Predict the announcement, then compare.

| Check | Question | Example for a date filter |
| --- | --- | --- |
| Label | Is the visible label spoken in full? Skip this for icon buttons | "Date range", not "Date" |
| Name | Does the accessible name identify the control? | "Date range, orders filter" |
| Role | Does the role match what it does? | Pop-up button or combo box |
| State | Is the condition spoken, and spoken again when it changes? | Collapsed, then expanded |
| Value | Is the current value spoken? Nothing is needed if there is none | Last 6 months |
| Clear enough | With closed eyes, would you know what it is for? | "Last 6" alone would not be enough |

Also compare everything you see with everything you hear: badges, colored dots, counts, loading indicators, and errors.

Only a person can judge whether an announcement is clear enough. This project does not compare every control automatically yet. Authored journeys check name, role, state, and value for the steps you write.

## Names

- A control has one accessible name. `aria-labelledby` wins over `aria-label`, which wins over `label`, then the content, then `title`.
- `aria-label` replaces the visible label. If the visible text is not part of the name, 2.5.3 fails, because voice control users cannot say what they see.
- A screen reader may still speak the visible text as a description. Speech alone does not prove that 2.5.3 passes.
- A `title` on an element inside a link is not a name in Chrome. VoiceOver then reads part of the address.

## Read mode

Move through the page with Control+Option+Right. Every word must be reachable, in an order that makes sense. A sentence read in two or three parts is fine. See [Reading order](04-reading-order.md).

## Typical fixes

| Heard | Fix |
| --- | --- |
| "Button" | Add text or `aria-label` |
| "Link" followed by an address or file name | Add link text, or `alt` on the image |
| "Edit text, blank" | Connect a `label` with `for` and `id` |
| "Link" for something that acts on the page | Use a `button` |
| No expanded or collapsed | Set `aria-expanded` and update it |
| No pressed, selected, or ticked | Use the native control, or `aria-pressed`, `aria-selected`, `aria-checked` |
| The same name many times, such as "Delete" | Add the item: "Delete Priya Shah" |

## How the tool reads speech

It asks VoiceOver for the text of its last phrase through AppleScript. It does not record audio. A phrase can be missed if two follow quickly, and two equal phrases in a row cannot be told apart. The tool first checks that it can hear a known word, and marks unclear results as inconclusive, not as failures.
