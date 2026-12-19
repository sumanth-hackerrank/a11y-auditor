# Deque accessibility auditor

Run one keyboard journey against Deque checkpoints **2.4.3.a Focus Order**, **4.1.2.a Name, Role, Value**, and **4.1.3.a Status Messages**. The same plan runs with real VoiceOver on macOS and NVDA on Windows. Each run creates an HTML timeline, JSON evidence, and an Excel violation workbook. Each step shows its element with a green border for a pass and a red border for a failure. Failing steps also have a viewport screenshot.

## Quick start

From this directory, use Node.js 24.

```sh
npm ci
npx playwright install chromium
npm test
npm run verify:browser
npm run suite -- --browser-only
```

Open `results/suite/index.html`. For an example failure with a screenshot and an Excel row, open `results/browser-focus.html` after browser verification. Browser-only mode confirms keyboard focus and captures page evidence. It marks speech checks as blocked.

## Follow the setup steps

1. [Install and configure the screen readers](docs/01-setup.md)
2. [Author a journey with or without AI](docs/02-authoring.md)
3. [Run the audit on a fixture or staging site](docs/03-running-audits.md)
4. [Use separate authenticated role sessions](docs/04-roles-and-auth.md)
5. [Read and export HTML, Excel, and JSON reports](docs/05-reports-and-exports.md)
6. [Run in CI and troubleshoot](docs/06-ci-and-troubleshooting.md)
7. [Discover additional violations on a site](docs/07-discovery.md)
8. [Understand evidence and scope](docs/08-audit-evidence.md)
9. [Measure accuracy and use the AI checks](docs/11-accuracy-and-ai.md)

To test a whole site without writing test files, use the [automatic mode](docs/10-automatic-mode.md).

## Optional AI checks

AI checks give a second opinion on what a screen reader announced. They never change a result, and they can run for free:

```sh
A11Y_AI_PROVIDER=cli:claude npm run ai-review -- results/voiceover.json   # Claude Code, already signed in
A11Y_AI_PROVIDER=ollama npm run ai-review -- results/voiceover.json       # Ollama on this computer
A11Y_AI_PROVIDER=gemini GEMINI_API_KEY=... npm run ai-review -- results/nvda.json  # Gemini free tier
```

`cli:gemini`, `cli:codex`, `cli:ollama`, and `groq` work too. In GitHub Actions, the accuracy workflow runs a free model in Ollama on the runner, with no setup. See [step 11](docs/11-accuracy-and-ai.md).

The [testing guides](docs/guides/README.md) explain what to test, how to test it, and how to fix it. They include the [architecture](docs/guides/architecture.md).

The project tests explicit expectations for the three checkpoints and the states the plan reaches. A full accessibility audit also requires coverage of other states and checkpoints and human judgment where applicable.
