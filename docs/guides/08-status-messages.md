# Status messages

Checkpoint 4.1.3.a. Deque requires a screen reader, and names NVDA.

A status message tells people about a result, progress, or an error without moving focus: "Item deleted", "Loading", "5 results found", "Saved".

## Test

1. List every toast, loader, counter, and inline message.
2. Turn on the screen reader and trigger each one.
3. It is spoken, and focus stays where it was.
4. Trigger the same message twice. It is spoken both times.
5. Check that the message stays long enough to read. A toast that disappears in a few seconds and holds the only confirmation also fails 2.2.1.

Adding or deleting a row without moving focus needs a message too. Use 4.1.3 for it, not 1.3.1.

## Fix

Keep the live region in the page from the start, and change only its text.

```html
<div role="status" id="status"></div>
<script>document.querySelector("#status").textContent = "Item deleted";</script>
```

- `role="status"` waits for a pause. Use it for results and progress.
- `role="alert"` interrupts. Use it for errors.
- A region added together with its message may stay silent.
- If focus moves to the message, it does not need a live region.

## What the tool does

With `--states`, discovery reports status wording that appears after an action outside a live region. An authored journey with a `status` step waits for VoiceOver to say the message. Only that confirms speech. NVDA runs on the sample page in GitHub Actions. It has not been used on a real site yet.
