# 10. Automatic mode

One command finds the pages of a site, tests each one, opens what is hidden, and writes one report. No test files are needed.

```sh
npm run auto -- --url https://staging.example.com/ --output results/auto
```

Open `results/auto/index.html`. Use it only on a site that you are allowed to test.

## What it does

1. Follows links on the same site, in page order, up to `--max-pages` (20). It tests up to `--per-section` (3) pages of a section such as `/items/*`, because they usually share a layout.
2. Accepts cookie notices and simulates the camera and microphone.
3. Scans each page and presses Tab through it.
4. Opens menus, tabs, sections, and dialogs, and scans what they reveal. The report names the control that was pressed.
5. With `--voiceover` on a Mac, lets VoiceOver read each page. With `--nvda` on Windows, NVDA does. Leave the computer alone during this part.
6. Lists a problem that repeats on several pages, or after several buttons, once.
7. Compares the pages with each other. It flags a link to one address, or a control with one id, that is named differently on two pages, and one title used by pages whose main headings differ. Both are for a person to confirm.

The overview lists every page that was found but not tested, with the reason. Pages that open only through buttons are not found. Give their address in a separate run.

## What it never does

It does not follow links such as Log out or Delete, and it does not press controls such as Send or End. After a page has loaded, the step that presses controls blocks navigation and every request other than GET, HEAD, and OPTIONS. Content that an app loads with POST is therefore missing after a click. Forms are submitted empty only with `--submit-empty-forms`. With `--look-only`, nothing is pressed.

## Approve the behavior once

Check the Tab order and, with VoiceOver, the spoken order in the first report. If they are right, approve them:

```sh
npm run auto -- --approve --output results/auto
```

Later runs report every difference from the approved behavior. Findings stay in the report even if you approve, so a known problem is not hidden. Each run also marks findings that are new since the run before, and counts those no longer found. Pages with changing content, such as news, always differ.

## Signed-in pages

Save a session with a test account first. See [Use separate role sessions](04-roles-and-auth.md). Name the test site to allow pressing controls:

```sh
npm run auto -- --url https://staging.example.com/home --role candidate --storage-state .auth/candidate.json --landing-ready '[data-test-id=candidate-home]' --test-site staging.example.com --output results/candidate
```

Use a separate output folder for each role. Page content is left out of the report unless you add `--masked-evidence`.

## What still needs a person

Whether names, headings, and alternative text are right, whether the reading order keeps the meaning, actions that the tool never presses, and every checkpoint listed as Test by hand.
