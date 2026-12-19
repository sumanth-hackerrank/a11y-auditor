import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import XlsxPopulate from "xlsx-populate";
import { headers } from "../src/violations.mjs";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ acceptDownloads: true });
  await page.goto(new URL("../results/browser-focus.html", import.meta.url).href);
  assert.equal(await page.getByText("Step 7 · Tab", { exact: true }).count(), 1);
  const image = page.getByRole("img", { name: "Browser viewport after step 7" });
  await image.waitFor({ state: "visible" });
  assert.ok(await image.evaluate((element) => element.naturalWidth) > 0, "The report contains an embedded failure screenshot");

  const [json] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download JSON" }).click(),
  ]);
  const evidence = JSON.parse(await readFile(await json.path(), "utf8"));
  assert.equal(evidence[0].navigation[6].after, "body");
  assert.equal(evidence[0].navigation[6].result, "fail");

  const [html] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download HTML" }).click(),
  ]);
  const exported = await readFile(await html.path(), "utf8");
  assert.match(exported, /data:image\/png;base64,/);
  assert.match(exported, /Step 7/);

  const [excel] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download Excel" }).click(),
  ]);
  const workbook = await XlsxPopulate.fromFileAsync(await excel.path());
  const sheet = workbook.sheet("Violations");
  assert.deepEqual(sheet.range("A1:V1").value()[0], headers);
  assert.equal(sheet.cell("A2").value(), "2.4.3.a");
  assert.equal(sheet.cell("F2").value(), "No");
  assert.equal(sheet.cell("G2").value(), "No");
  assert.equal(sheet.cell("I2").value(), "#details");
  assert.match(sheet.cell("K2").value(), /tabindex="-1"/);
  assert.match(sheet.cell("D2").hyperlink(), /dequeuniversity\.com/);
  assert.match(sheet.cell("R2").hyperlink(), /step-7\.png$/);
  assert.equal(sheet.cell("A3").value(), undefined);
  assert.equal(typeof sheet.cell("Q2").value(), "number");
  console.log("Verified navigation timeline, embedded PNG, and JSON, HTML, and Excel downloads.");
} finally {
  await browser.close();
}
