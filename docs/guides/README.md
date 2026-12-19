# Accessibility testing guides

What to test, how to test it, when it fails, and how to fix it. The guides follow WCAG and Deque checkpoint numbers, and add what real VoiceOver runs showed.

| Guide | Covers |
| --- | --- |
| [Keyboard](01-keyboard.md) | Tab order, reachability, focus visibility, traps, shortcuts |
| [Dialogs and focus](02-dialogs-and-focus.md) | Opening, containment, Escape, focus return, lost focus |
| [Screen reader](03-screen-reader.md) | Announcements, read mode, what VoiceOver should say |
| [Reading order](04-reading-order.md) | The order in which content is read |
| [Forms and errors](05-forms-and-errors.md) | Labels, hints, required fields, error messages |
| [Images and icons](06-images-and-icons.md) | Alternative text, decorative images, icon buttons |
| [Structure and navigation](07-structure-and-navigation.md) | Headings, lists, tables, landmarks, titles, links, language |
| [Status messages](08-status-messages.md) | Toasts, loaders, counts, live regions |
| [Hidden and dynamic content](09-hidden-content.md) | Menus, dropdowns, frames, cookie notices, permissions |
| [What not to report](10-what-not-to-report.md) | Behavior that looks wrong but is not a failure |
| [Reporting a bug](11-reporting-bugs.md) | Template, severity, evidence |
| [Accuracy and limits](12-accuracy-and-limits.md) | What the tool finds, what it misses |
| [Architecture](architecture.md) | How the project works and what it uses |

## Base rule

Everything interactive must work with the keyboard. Every piece of information on the page must reach a screen reader.

## Order of a page audit

One thorough pass answers several checkpoints. Do not repeat a pass for each row of the checklist.

1. Look at the page. List its components, hidden content, media, tables, lists, and colors that carry meaning.
2. Run `npm run discover` on the page, then on each hidden state. See [Hidden and dynamic content](09-hidden-content.md).
3. Do the keyboard pass. It answers 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, and 3.2.1.
4. Do the screen reader pass. It answers 1.1.1, 1.3.1, 2.4.4, 2.4.6, 2.5.3, 3.3.2, 4.1.2, and 4.1.3.
5. Run `npm run reading-order`, then read the order it lists. It answers 1.3.2.
6. Check the markup of tables, lists, headings, landmarks, the title, and the language.
7. Check zoom, reflow, text spacing, and contrast by hand.
8. Confirm each "needs review" item, complete the checklist, and log the bugs.

On a new page, do everything. After a small change, test the changed parts and the components that share their code.

Audit each user role separately. A pass for one role says nothing about another, even when both use the same component.

## What the results mean

| Result | Meaning | What to do |
| --- | --- | --- |
| Failed | The page proves the problem by itself | Confirm it once, then log it |
| Needs review | The tool found a candidate | Decide with the guide |
| Best practice | Deque or the ARIA practices recommend a change. WCAG does not require it | Log it as minor, or discuss it |
| Blocked | The check could not run | Fix the cause and repeat it |
| Test by hand | Nothing was found automatically. This is not a pass | Test it with the guide |
