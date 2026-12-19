# Hidden and dynamic content

A scan sees only what is open. Menus, filters, dialogs, tooltips, tabs, accordions, date pickers, and errors need their own scan.

## Test

1. List every hidden component on the page.
2. Write a state for each one and scan it:

   ```json
   [
     { "name": "Status filter open", "actions": [{ "role": "button", "name": "Status filter", "ready": "[role=listbox]" }] }
   ]
   ```

   ```sh
   npm run discover -- --url https://staging.example.com/ --states states.json --report results/status-filter.json
   ```

3. Check the keyboard and the announcement of each component by hand.

In axe DevTools, a dropdown can close when you click in DevTools. Turn on Rendering > Emulate a focused page first.

## Frames

Give every `iframe` a meaningful title, such as "Code editor". Tab must enter and leave it. If a menu inside a frame cannot be kept open, open the frame's address in a new tab, scan it there, and note that in the report. Then repeat the keyboard and screen reader checks in the original page.

## Tooltips and hover content

Content that appears on hover also appears on focus, stays while the pointer is on it, and closes with Escape. A link inside a tooltip can be reached. This is 1.4.13.

## Cookie notices

The tool accepts cookie notices so that it can test the page behind them. The notice itself is then untested. Test it once with `--keep-cookies`. The tool does not accept terms of service or other agreements.

## Camera, microphone, and location

The tool allows them for the tested site. In Chromium the camera and microphone are simulated. Test the refused state with `--deny-permissions`. The message must be announced and explain what to do.

## Signed-in pages

Save a session with a test account. See [Use separate role sessions](../04-roles-and-auth.md). Reports of signed-in pages hide page content unless you add `--masked-evidence`. Interaction checks do not run there, because a click can change real data.
