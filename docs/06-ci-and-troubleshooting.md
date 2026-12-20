# 6. Run in CI and troubleshoot

The repository workflow is [Deque accessibility audit](../.github/workflows/deque-accessibility.yml). It runs browser verification on Linux, and VoiceOver on macOS and NVDA on Windows, each with the deliberate failures, a read-through, and the sample suite. The [Screen reader accuracy](../.github/workflows/screen-reader-accuracy.yml) workflow compares both readers with human results, as in [step 11](11-accuracy-and-ai.md). All jobs upload available HTML, JSON, Excel, and screenshots as artifacts. Download the artifact and open the HTML locally. The workflows replay checked-in cases without model credentials.

- **Speech probe failed**. Check the runner has a live desktop session and the screen reader can announce a normal focus change in Chromium. On macOS, check that **Allow VoiceOver to be controlled with AppleScript** is on in VoiceOver Utility, and that **System Settings > Privacy & Security > Automation** lets your terminal control VoiceOver. On Windows, verify Guidepup installed NVDA in the user session the job uses.
- **Guidepup cannot mount preferences on macOS**. Try the default AppleScript driver. The Guidepup profile driver needs access to the VoiceOver preferences directory.
- **Hosted job cannot support the desktop**. Provision a self-hosted runner for that platform with a usable desktop session, permit the relevant automation, and change the job's runner label.
- **Screenshot unavailable**. Check the preceding step error and whether the page or browser closed. The report preserves the error even when no screenshot can be captured.
- **Staging roles are blocked**. Verify test account state and the `ready` selector. If using CI, confirm staging is reachable from its network and that the appropriate session is provisioned.
- **Wrong phrase matched or missed**. Inspect the exact announcement log and update the expected alternatives based on the requirement and verified screen reader output.

Use the healthy fixture and all three deliberate failures as the native runner acceptance check. The fixture batch keeps one reader session and gives each case a fresh browser context. A headless browser run does not verify announcement behavior or independent screen reader browsing cursor navigation. The current audit reads focus in the main document.
