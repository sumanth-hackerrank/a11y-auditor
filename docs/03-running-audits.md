# 3. Run an audit

## Bundled fixture

```sh
npm run audit
npm run audit -- --fault focus
npm run audit -- --fault control
npm run audit -- --fault status
```

The healthy fixture should pass the three checks in a configured native environment. The injected faults skip a tab stop, give a checkbox the wrong name, or make a visible status silent. The native verification command runs all four variants and checks that the intended result is reported for each checkpoint.

## A staging page

```sh
npm run audit -- --url https://staging.example.com/candidates --case cases/candidates.json --ready '#refresh' --role interviewer --report results/interviewer.json
```

Use a plan and selectors specific to the target. The optional `--ready` selector confirms the expected state loaded before navigation. Target URLs must use HTTP or HTTPS. The audit report omits their query and fragment.

## Multiple journeys

```sh
npm run suite -- --config cases/suite.json --output results/suite
npm run suite -- --config cases/suite.json --role interviewer-demo --browser-only
```

A suite runs cases in separate browser sessions and writes an index with per-role results. Run native jobs sequentially within one desktop session because the screen reader and keyboard are shared. The bundled role examples exercise the same local fixture.

Exit codes are 0 for a pass within the required scope or a successful browser-only run, 1 for an observed checkpoint failure, and 2 for incomplete coverage, invalid input, or a runner error. A native capture probe runs for each case and is repeated after uncertain speech evidence. Sampled speech that cannot establish an announcement is inconclusive.

Choose `--browser chromium`, `--browser firefox`, or `--browser webkit` and install that Playwright browser first. Playwright WebKit is a separate browser build from Safari. Verify each reader/browser pairing on its intended runner.

Adjust `--focus-ms`, `--settle-ms`, `--speech-ms`, `--status-ms`, or `--ready-ms` for the application and runner. A lost or unstable target prevents dependent keypresses. Later checks are recorded as blocked.

## Cookie notices and permissions

Audits, discovery, and the interaction check accept cookie notices automatically so that the page behind them can be tested. Only a button in a notice about cookies is pressed. Terms of service and other agreements are left for you. The report says when a notice was accepted, because the notice itself is then untested. Use `--keep-cookies` to leave it open and test it.

The tested site may also use the camera, microphone, location, and notifications. In Chromium the camera and microphone are simulated, and the location is fixed, so nothing real is recorded. Firefox and WebKit support fewer permissions and no simulated devices. Use `--deny-permissions` to test what people see when access is not granted.

## Focus order map and vision check

Every audit takes a full-page screenshot at the start and draws the focus order map on it. A dialog opening or closing, or a move to another page, starts a new map with a fresh screenshot. Each step is compared with the steps before it (focus direction, label in name, focus outside an open dialog, group or list names not heard). These findings are marked Needs review and change no verdict.

| Option | Default | What it does |
| --- | --- | --- |
| `--vision` | off | Screenshots every step and asks an AI vision model about each one. See the README for providers. |
| `--vision-batch` | 4 | Steps per AI call. |
| `--no-focus-map` | off | Skips the full-page screenshot and the map. |
| `--video` | `A11Y_VIDEO`, else `off` | Records a video of the run: `off`, `failures`, or `all`. See the README section on video. |
| `--video-size` | `A11Y_VIDEO_SIZE`, else `medium` | `small`, `medium`, `large`, or `WIDTHxHEIGHT`. |

`npm run vision -- results/voiceover.json` runs the vision check on a report you already have and rewrites its HTML and Excel files. With `--private-evidence` or a stored sign-in, no screenshots are kept, so there is no map and no vision check.

## Speed, shards, and baselines

| Option | Default | What it does |
| --- | --- | --- |
| `--quiet-ms` | 1500 | Stops listening once the reader has spoken and then been quiet this long. Status messages wait at least 2000 ms. 0 waits the full `--speech-ms` or `--status-ms`. |
| `--baseline <file>` | none | Compares the focus order with the saved one, and saves it if there is none. |
| `--update-baseline` | off | Saves this run's order as the new baseline. |
| `suite --shard 1/2` | all cases | Runs every second case starting at the first. |
| `suite --cases a,b` | all | Runs only these case IDs. |
| `suite --baselines <folder>` | none | A baseline per case in this folder. |
| `suite --history <file>` | none | Adds this run's scores to the trend file and draws the trend in the report. |
