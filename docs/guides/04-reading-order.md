# Reading order

Checkpoint 1.3.2.a. Deque requires a screen reader when the page has dynamic content.

Reading order is the order in which a screen reader reads all content. Focus order is the order of Tab stops. Test and report them separately.

## When it fails

A different order is not a failure by itself. It fails when:

- the meaning changes and nothing in the code explains the intended order,
- meaningful content is skipped, or
- hidden content is read.

A sidebar read after the main content is fine. A price read after the name of the next product fails.

## Test

1. Run `npm run reading-order -- --url <page> --report results/reading-order.json`. Leave the keyboard and mouse alone while VoiceOver or NVDA speaks. If another app comes to the front, the run stops and saves nothing, so that private text never reaches a report.
2. Read the section "Order read by VoiceOver" without looking at the page. Does it make sense?
3. Look at each item marked Jump. It sits above or before the previous item on the page.
4. Look at what was visible but never announced. See the table below.
5. Open each menu, dialog, and section by hand and continue reading. The new content must follow its trigger logically. In a modal dialog, reading must stay inside it.

Expected on a list page: header, filters, main action, table rows, pagination.

## Results

| Result | Meaning |
| --- | --- |
| Best practice | Two neighbors are swapped, such as a caption before its headline |
| Needs review | Three or more items are read in reverse, or visible text was not read |

## Visible but not announced

| Found | Result | Decide |
| --- | --- | --- |
| A control that VoiceOver skipped and the page hides from screen readers | Failed | Expose it |
| A control that VoiceOver skipped for another reason | Needs review | Move to it by hand, then log it if it stays silent |
| A control announced only by its role, such as "button" | Failed | Give it a name |
| Text or a badge, such as an unread count, that was not read | Needs review | It fails unless the same information is announced elsewhere |
| An image that was not read | Needs review | Fine if it is decorative. Otherwise it needs alternative text |

Colored dots and other signs drawn without text or an image cannot be found this way. Compare what you see with what you hear.

## Fix

Put the HTML in the order people should read it, then position it with CSS. `float: right`, `flex-direction: row-reverse` or `column-reverse`, `order`, and absolute positioning change what people see, not what they hear. Remove `aria-hidden` from meaningful text.

## Example

Three blocks are shown as Cleanse, Exfoliate, Moisturise. All float right, so the HTML holds them in reverse. VoiceOver read Moisturise, Exfoliate, Cleanse. The steps now have the wrong meaning, so this fails.
