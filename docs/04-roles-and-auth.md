# 4. Use separate role sessions

Use a dedicated test account for each role. Capture saved Playwright state once in a visible desktop session.

```sh
npm run auth -- --url https://staging.example.com/login --output .auth/interviewer.json --ready '[data-test-id=interviewer-home]'
npm run auth -- --url https://staging.example.com/login --output .auth/candidate.json --ready '[data-test-id=candidate-home]'
```

Complete sign-in in Chromium, return to the shell, and press Enter. Use separate rooms or disposable data where possible. Saved state can contain session cookies or application storage, so keep it in the ignored `.auth/` directory and provision it separately on CI runners.

Use the paths in a suite configuration. They are relative to the configuration file.

```json
{
  "name": "Interviews accessibility checks",
  "cases": [
    {
      "id": "interviewer-filters",
      "role": "interviewer",
      "url": "https://staging.example.com/interviewer",
      "ready": "[data-test-id=interviewer-home]",
      "plan": "interviewer-filters.json",
      "storageState": "../.auth/interviewer.json"
    }
  ]
}
```

Add an independent candidate entry with its own storage state, page, and plan. If a session expires or the role-specific page does not load, the readiness check records a runner error instead of reporting results for a sign-in page.
