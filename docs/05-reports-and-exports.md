# 5. Read and export reports

A single audit writes HTML, JSON, a violation workbook, and masked PNG screenshots for failed steps when permitted. A suite also writes `index.html`, `suite.json`, and `violations.xlsx` for all its runs. Open the HTML in a browser. It includes the run context, keyboard actions, before and after focus, check results, relevant announcement text, status changes, and failure screenshots. When the browser can no longer provide a screenshot, the step shows the capture error.

Each step also shows its element, cropped from the same moment. The border is part of the PNG. **Green** is a verified pass and **red** is a failure. **Amber** is blocked, inconclusive, needs review, or a best practice. **Blue** is a Tab stop recorded without a verdict. In browser-only mode, steps that need speech are amber because nothing was heard. Typed text is hidden, and editable or private regions are covered in gray. A step without a visible element has no element image.

Findings are grouped by Deque checkpoint, with the most serious first. Each rule shows its fix and its screen reader check once, followed by every affected element. Filter by result or search in the side panel.

Use **Download HTML** for a standalone copy with embedded screenshots and Excel export, **Download JSON** for structured evidence, **Download Excel and screenshots** to keep the workbook and its linked images together, **Download Excel** for the workbook alone, or **Print / Save as PDF**.

Merge individual JSON reports with the CLI.

```sh
npm run report -- --format html --output results/combined.html results/voiceover.json results/nvda.json
npm run report -- --format xlsx --output results/violations.xlsx results/voiceover.json results/nvda.json
```

## Excel violation fields

The workbook uses this column order.

Rule ID, Description, Help, Help URL, Impact, Manual SR, Needs Review SR, IGT, Selector, Summary, Source Code, Tags, Found By, Test Title, Test URL, Share URL, Created At, Screenshot URL, Fixed At, Fixed By, Issue Type, Comments.

- The workbook exports observed failures and labeled best-practice advisories. Use HTML for inconclusive, blocked, untested, or passing checks.
- **Help URL** links to the applicable Deque University guidance. **Impact** is the project's triage default or a case override and can be edited in Excel. Deque's severity for an axe-core rule does not imply the same severity for every checkpoint finding.
- **Manual SR** and **Needs Review SR** start at **No** for exported automated findings. **IGT**, **Fixed At**, **Fixed By**, and **Comments** are blank for later triage. **Created At** uses UTC.
- **Source Code** is the observed HTML element shell when the selector matches uniquely, with a limited set of structural attributes. **Found By** identifies the actual measurement method.
- **Share URL** and an optional hosted screenshot directory URL come from `--share-url` and `--artifact-base-url` or the suite settings `shareUrl` and `artifactBaseUrl`. Without a hosted screenshot directory, keep the workbook beside the report output so its relative PNG links work. The standalone HTML embeds its screenshots.

Reports from the demo faults are synthetic examples. Store staging screenshots and exports with the same access controls as the test environment.

Screenshots use run-specific folders so a new report cannot refer to an image from a previous run. For authenticated runs, restricted evidence is automatic. Use `--private-evidence` for other sensitive pages. Restricted evidence omits screenshots and raw page text. Public evidence masks common sensitive controls in screenshots and redacts recognizable email addresses and secrets from serialized text. Review evidence before sharing, including screenshots of pages with sensitive text outside marked controls.
