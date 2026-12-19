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

Exit codes are 0 for pass or a successful browser-only run, 1 for an observed checkpoint failure, and 2 for an invalid input or runner error. A native capture probe must pass before speech can count as evidence.
