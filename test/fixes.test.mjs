import assert from "node:assert/strict";
import { test } from "node:test";
import { buildTag, startTag, suggestFix } from "../src/fixes.mjs";

test("the opening tag is read and written back with its attributes", () => {
  const tag = startTag('<input id="q" type="text" required>');
  assert.deepEqual(tag, { tag: "input", attributes: { id: "q", type: "text", required: "" }, text: "" });
  assert.equal(buildTag("input", { ...tag.attributes, "aria-label": 'Say "hi"' }), '<input id="q" type="text" required aria-label="Say &quot;hi&quot;">');
  assert.equal(buildTag("button", { type: "button" }, "Go"), '<button type="button">Go</button>');
});

test("each planted bug gets the fix that matches it, filled in from the element", () => {
  const label = suggestFix({ id: "label", rule: {}, sourceCode: '<input id="q" type="text">' });
  assert.match(label.after, /<label for="q">.*<\/label>\n<input id="q" type="text">/);
  const mismatch = suggestFix({ id: "sequence-label-in-name", rule: {}, sourceCode: '<input id="shortlist" type="checkbox" aria-label="Miscellaneous option">', summary: 'The visible label "Shortlisted only" is not part of the accessible name "Miscellaneous option".' });
  assert.match(mismatch.after, /aria-label="Shortlisted only, miscellaneous option"/);
  assert.match(suggestFix({ id: "tabindex", rule: {}, sourceCode: '<a href="/c" tabindex="1">Third link</a>' }).after, /^<a href="\/c">Third link<\/a>$/);
  assert.match(suggestFix({ id: "sr-message-silent", rule: {}, sourceCode: '<div id="toast">Search saved</div>' }).after, /role="status"/);
  assert.match(suggestFix({ id: "kb-focus-return", rule: {} }).after, /opener\.focus\(\)/);
  assert.match(suggestFix({ id: "kb-skip-link", rule: {}, sourceCode: '<a href="#content">Skip to content</a>' }).after, /<main id="main" tabindex="-1">/);
  assert.match(suggestFix({ id: "nav-ambiguous-links", rule: {}, sourceCode: '<a href="/news/1">Read more</a>' }).after, /Read more<span class="visually-hidden">/);
  assert.match(suggestFix({ id: "kb-reflow-order", rule: {} }).after, /column-reverse/);
  assert.equal(suggestFix({ id: "color-contrast", rule: {}, sourceCode: "<p>x</p>" }), null, "rules without a template keep the written guidance");
});
