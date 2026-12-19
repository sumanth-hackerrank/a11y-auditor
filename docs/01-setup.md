# 1. Install and configure

Use Node.js 24. Run commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm test
```

For a single headless smoke test, use `npm run verify:browser`. On Linux CI, install Chromium with `npx playwright install --with-deps chromium`.

## macOS VoiceOver

Open VoiceOver Utility and enable **Allow VoiceOver to be controlled with AppleScript** in General. In **System Settings → Privacy & Security → Accessibility**, allow the Terminal or IDE that launches the audit. If macOS asks for Automation access to VoiceOver, grant it for that launcher. Use a visible desktop session with a consistent English VoiceOver configuration.

```sh
npm run audit
npm run verify:native
```

The default macOS driver starts VoiceOver when needed and reads its actual announcements through AppleScript. It leaves an already-running VoiceOver session active. A separate Guidepup profile driver is available. To use it, configure Guidepup, install its VoiceOver asset, and add `--mac-driver guidepup` to the audit or suite command.

## Windows NVDA

Use a visible Windows desktop session for the runner. Keep the session available while the tests execute.

```sh
npx guidepup setup
npx guidepup install nvda
npm run audit
npm run verify:native
```

Guidepup installs and drives the designated NVDA version. See [Guidepup setup](https://www.guidepup.dev/docs/guides/machine-setup) and [manual VoiceOver permissions](https://www.guidepup.dev/docs/guides/manual-voiceover-setup).
