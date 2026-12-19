# 2. Author a journey

Use the [sample QA description](../cases/candidates-qa.md) and its [target catalog](../cases/candidates-catalog.json). A catalog maps names such as `shortlisted` to stable selectors. Selectors let the runner observe the intended target after a keypress. The runner reaches controls with the keyboard.

## Generate a plan from plain English

Set `AI_GATEWAY_API_KEY` and `A11Y_PLAN_MODEL` in the shell. A model is identified by its gateway provider/model ID and must support structured object generation.

```sh
npm run plan -- --input cases/candidates-qa.md --catalog cases/candidates-catalog.json --output cases/generated-candidates.json
npm run plan -- --validate cases/generated-candidates.json
```

The compiler sends the written QA case and catalog names and purposes to the model. It resolves selectors locally, rejects unknown targets, and stops if the model asks for a missing expectation. Exclude credentials and user data from the QA description. Keep the validated plan in version control for deterministic replays.

## Author or reuse a plan offline

Use [the checked-in plan](../cases/candidates.json) directly or save a new JSON case with the same structure. Existing plans run without AI credentials.

- `key` accepts Tab, Shift+Tab, Enter, Space, Escape, and the four arrow keys.
- `focus` is the expected focused element after the action.
- `control` accepts name, role, state, and value. Each array holds wording alternatives. All supplied fields must match. Use `reject` for phrases such as “not checked.”
- `status` supplies a selector and expected message. The runner checks the message newly appeared, was announced, and did not receive focus.
- Optional top-level `tags` flow into Excel. Optional `impact` maps a checkpoint ID to Critical, Serious, Moderate, or Minor.

Use a clean page state and assert only behavior your QA case defines. To test both supported screen readers, avoid assertions about exact punctuation and complete sentence order.
