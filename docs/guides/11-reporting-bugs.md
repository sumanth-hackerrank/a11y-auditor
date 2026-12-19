# Reporting a bug

## Template

```text
Title: [A11y][2.4.3] Focus moves to page top after closing Settings
Page and role:    Settings, administrator
Checkpoint:       2.4.3.a Focus Order, Level A
Environment:      macOS 14, Chrome 129, VoiceOver on
Steps:            1. Press Tab to Settings. 2. Press Enter. 3. Press Escape.
Actual:           document.activeElement is body. The next Tab starts at the top.
Expected:         Focus returns to Settings.
Announcement:     Quote the exact words from the caption panel.
Impact:           Keyboard and screen reader users lose their place.
Severity:         Serious
Suggested fix:    Focus the Settings button when the dialog closes.
Evidence:         Screenshot or recording, and the element's HTML
```

## Choose the checkpoint

| Problem | Checkpoint |
| --- | --- |
| No name, wrong role, missing state or value on a simple control | 4.1.2.a |
| The same on tabs, dialogs, sliders, and other complex widgets | 4.1.2.b |
| A whole feature cannot be used with a screen reader | 4.1.2.c |
| The visible label is not in the name | 2.5.3.a |
| The name exists but is not clear | 2.4.6.b, or 2.4.4.a for links |
| Cannot be reached or operated with the keyboard | 2.1.1.a |
| Wrong order, lost focus, or no focus return | 2.4.3.a |
| Focus cannot be seen | 2.4.7.a |
| A message is not announced | 4.1.3.a |
| An error is not in text or names no field | 3.3.1.b |
| Content is read in a misleading order, or skipped | 1.3.2.a |

Log each problem once, under the most specific checkpoint.

## Severity

| Severity | Use |
| --- | --- |
| Critical | A task cannot be completed: an unnamed button, an unreachable control, a trap |
| Serious | A task is hard or confusing: lost focus, missing state, silent error |
| Moderate | Extra effort: unclear names, missing hint, wrong title |
| Minor | Best practices and small inconsistencies |

The Excel export uses these four levels.

## Before you log it

- Reproduce it in a fresh page.
- Quote what you heard. Do not write what you expected to hear.
- Keep passwords, tokens, and personal data out of text and images.
- Check that the problem is not already logged for the same component.

## Retest

Repeat the same steps with the same browser and screen reader. Check the state before and after the action. Then check other pages that use the component.
