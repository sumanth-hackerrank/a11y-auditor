# Keyboard

Checkpoints 2.1.1.a, 2.1.1.b, 2.1.2.a, 2.1.4.a, 2.4.3.a, 2.4.7.a, and WCAG 2.2 criterion 2.4.11.

## Prepare

- On macOS, turn on System Settings > Keyboard > Keyboard navigation.
- In Safari, turn on Settings > Advanced > Press Tab to highlight each item on a webpage.
- In DevTools, add a Live Expression for `document.activeElement`. If it shows `body` after an action, focus was lost.
- Put the mouse aside.

## Expected keys

| Key | Expected behavior |
| --- | --- |
| Tab, Shift+Tab | Next and previous control, in reverse order of each other |
| Enter | Activates links and buttons, opens menus and dialogs, submits forms |
| Space | Activates buttons, toggles checkboxes, opens dropdowns. Does not activate links |
| Arrow keys | Move inside a menu, list, radio group, tab list, slider, or date picker |
| Escape | Closes the dialog, menu, or tooltip from any element inside it |
| The editor's own exit key | Leaves a code or rich text editor that uses Tab itself. The key must be documented |

## Test

1. Click the address bar and press Tab. Focus enters the page, at the skip link if there is one.
2. Press Tab to the end of the page. At every stop, ask:
   - Can I see where focus is?
   - Is the element in view and not covered by a sticky bar, cookie notice, or chat widget?
   - Is the order logical?
   - Is this element interactive?
3. Activate each control with Enter. Try Space on buttons and checkboxes.
4. Press Shift+Tab back to the top.
5. Compare the stops with the controls you can see. Every control must be reached with Tab, or with arrow keys inside its group.
6. After the last control, Tab must continue to the browser or the top of the page.
7. Repeat at 200% zoom for covered focus.

To start in the middle of a page, click an empty place just before the control, then press Tab.

## Rules

| Rule | Source | Result |
| --- | --- | --- |
| Every control can be reached and operated, including small arrows, close icons, and third-party widgets | 2.1.1 | Failure |
| Controls shown on hover, such as a row's ⋮ menu, also appear on keyboard focus | 2.1.1 | Failure |
| Content in a hover tooltip can also be reached from the keyboard | 2.1.1, 1.4.13 | Failure |
| Mouse actions such as drag, draw, and resize have a keyboard alternative. Freehand drawing is exempt | 2.1.1 | Failure |
| Focus is visible at every stop. The indicator has a contrast of at least 3:1 | 2.4.7, 1.4.11 | Failure |
| Part of the focused element stays visible | 2.4.11 | Failure only if it is fully covered |
| The order keeps the meaning | 2.4.3 | Failure |
| Focus can leave every component | 2.1.2 | Failure if no key works |
| A disabled control is skipped | Common practice | WCAG failure only if it is not announced as disabled |
| Static text does not take focus | Deque best practice | Best practice |
| A dropdown opens on its selected option | ARIA practices | Best practice |
| Shortcuts do not clash with browser or screen reader keys | Deque 2.1.1.b | Deque issue. WCAG has no criterion for it |
| A single-letter shortcut can be turned off, changed, or works only on focus | 2.1.4 | Failure |

Before you call something a trap, try Tab, Shift+Tab, arrows, Escape, and Enter. An editor may use Tab itself if another key leaves it and people are told which.

To find single-letter shortcuts, ask a developer, press `Shift+?`, then press letters, numbers, and symbols with focus on the page.

## Typical fixes

- Use a native `button` or `a href`. They bring focus, Enter, Space, and a role.
- For a custom control, add a role, `tabindex="0"`, and a key handler for Enter and Space.
- Replace `outline: none` with a `:focus-visible` style.
- Show row actions with `:focus-within` as well as `:hover`.
- Remove positive `tabindex` values. Put elements in the right order in the HTML.
- Add `scroll-padding` so that sticky bars do not cover focus.

## What the tool does

`npm run discover` presses Tab through the page and reports unreachable controls, missing indicators, hidden or covered focus, disabled and static stops, possible traps, order against the layout, and changes on focus. With `--interact` it also checks hover-only row actions and a few single letters.

Test by hand: arrow keys inside widgets, editor exit keys, drag and drop, shortcuts with a screen reader running, 200% zoom, and controls that the tool never presses, such as Submit or Delete.
