# 2. Author a journey

Use the [sample QA description](../cases/candidates-qa.md) and its [target catalog](../cases/candidates-catalog.json). A catalog maps names such as `shortlisted` to stable selectors. Selectors let the runner observe the intended target after a keypress. The runner reaches controls with the keyboard.

## Generate a plan from plain English

Choose an AI provider as in [step 11](11-accuracy-and-ai.md), for example `A11Y_AI_PROVIDER=cli:claude` or `A11Y_AI_PROVIDER=ollama`, which are free. `AI_GATEWAY_API_KEY` with `A11Y_PLAN_MODEL` still works.

```sh
npm run plan -- --input cases/candidates-qa.md --catalog cases/candidates-catalog.json --output cases/generated-candidates.json
npm run plan -- --validate cases/generated-candidates.json
npm run plan -- --approve cases/generated-candidates.json --input cases/candidates-qa.md --output cases/reviewed-candidates.json
```

The compiler sends the written QA case and catalog names and purposes to the model. It resolves selectors locally, rejects unknown targets, and stops if the model asks for a missing expectation. Exclude credentials and user data from the QA description. Review each step and expectation against the original QA case and add the computed-semantics contracts before approving the draft. Approval checks the source digest. A draft can run for investigation with `--allow-draft`, but cannot produce a native pass.

## Author or reuse a plan offline

Use [the checked-in plan](../cases/candidates.json) directly or save a new JSON case with the same structure. Existing plans run without AI credentials.

- `key` accepts Tab, Shift+Tab, Enter, Space, Escape, and the four arrow keys.
- `focus` is the expected focused element after the action. Use a CSS selector or an object such as `{"selector":"#save","frames":["#editor-frame"]}`. Open shadow roots are supported. Set `preFocus` when an activation starts from a control that the previous step did not establish.
- `control` accepts name, role, state, and value. Each array holds wording alternatives. The supplied speech terms must match within one captured phrase. Define `semantics` with the computed role and name and any tested state or value. Use `reject` for phrases such as “not checked.”
- `status` supplies a selector and expected message. The runner checks a new message or observed update, including repeated text, and verifies the announcement and focus. Use `status.live` to declare the expected live-region behavior.
- `keyboard` asserts a visible result, `visibleFocus` an explicit outline contract, `noTrap` an exit from a known container, and `error` a visible message linked to its field.
- `virtual` supports Guidepup navigation commands for headings, landmarks, and adjacent reading items. The AppleScript driver reports these as blocked.
- Top-level `required` defines the checkpoint IDs that must pass. The default covers Focus Order, Name, Role, Value, and Status Messages. Report coverage always states the scope.
- Optional top-level `roles` lists one browser window per role, such as an interviewer and a candidate, each with its `url`, an optional `ready` selector, and an optional `signIn`. Every step then names its `role`, and a `capture` step can read a value, such as an interview link, for a later role's `url` as `{name}`. See [one journey, two roles](04-roles-and-auth.md#one-journey-two-roles).
- Optional top-level `tags` flow into Excel. Optional `impact` maps a checkpoint ID to Critical, Serious, Moderate, or Minor.

Use a clean page state and assert only behavior your QA case defines. To test both supported screen readers, avoid assertions about exact punctuation and complete sentence order.
