# 7. Discover violations on a site

Discovery supplements the checkpoint runner. It scans reachable states with axe-core, walks keyboard focus, records accessibility snapshots, and exports confirmed automated rule failures. It lists axe-core incomplete checks for review. Use an explicit journey with a native reader for announcement behavior, including status changes and the meaning of spoken labels.

```sh
npm run discover -- --url https://chatgpt.com/ --button "Log in" --ready 'input[type=email]' --report results/chatgpt-signed-out.json
```

This scans the landing page and attempts to reach the sign-in form by tabbing to Log in and pressing Enter. No account or submitted prompt is required. If the site returns an access challenge, the auditor records the state as blocked and excludes it from the violation workbook. The keyboard trace comes from the browser accessibility tree. It is distinct from VoiceOver and NVDA speech.

Try the seeded unnamed-button fixture to confirm the detection and report pipeline.

```sh
npm run discover -- --fixture-fault --report results/discovery-fixture.json
```

Open the generated HTML for screenshots and evidence, or download Excel for confirmed automation findings. Out-of-scope pages, unreachable states, meaning and quality judgments, virtual-cursor navigation, and platform-specific announcement behavior need additional coverage.

## HackerRank Work login

The checked-in HackerRank case uses the public signed-out login page. It checks keyboard focus, control names and roles, and the Remember me checkbox state. It does not activate Next, single sign-on, or the free-trial link. A status message triggered by authentication is outside this case.

```sh
npm run suite -- --config cases/hackerrank-work-suite.json --output results/hackerrank-work
npm run discover -- --url https://www.hackerrank.com/work/login --landing-ready 'button:has-text("Continue with Google")' --report results/hackerrank-work-login.json
```

The readiness selector waits for the login controls to load. Use the native suite on macOS or Windows to collect VoiceOver or NVDA speech.
