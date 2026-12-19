import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describeChange } from "../src/auto.mjs";
import { isUnsafeLink, pageAddress, sectionOf } from "../src/crawl.mjs";
import { readJson, writeJson } from "../src/files.mjs";

const site = "https://example.com";
assert.equal(pageAddress(`${site}/a/?utm_source=x&b=2&a=1#top`, site), `${site}/a?a=1&b=2`);
assert.equal(pageAddress("https://other.com/", site), null);
assert.equal(pageAddress("mailto:a@example.com", site), null);
assert.equal(sectionOf(`${site}/items/1`), sectionOf(`${site}/items/2`));
assert.notEqual(sectionOf(`${site}/about`), sectionOf(`${site}/pricing`));
for (const [path, text] of [["/logout", "x"], ["/account/sign-out", "x"], ["/items?delete=1", "x"], ["/x", "Log out"], ["/x", "Sign off"], ["/sign%20out", "x"], ["/x", "Switch account"]]) assert.ok(isUnsafeLink(site + path, text), path);
assert.ok(!isUnsafeLink(`${site}/blogouters`, "Blog outers"));
assert.deepEqual(describeChange("Tab order", ["A", "B"], ["A", "B"]), []);
assert.match(describeChange("Tab order", ["A", "B"], ["B", "A"])[0], /different order.*Position 1 was "A" and is now "B"/);
assert.match(describeChange("Tab order", ["A", "B"], ["A", "C"])[0], /Added: "C"\. Missing: "B"/);

let version = 1;
const requests = [];
const header = '<header><nav aria-label="Main"><a href="/">Home</a> <a href="/about">About</a> <a href="/items/1">Item 1</a> <a href="/items/2">Item 2</a> <a href="/items/3">Item 3</a> <a href="/gone">Old page</a> <a href="/guide.pdf">Guide</a> <a href="/logout">Leave</a> <a href="https://example.org/">Partner</a></nav><button class="bell"></button></header>';
const page = (title, body) => `<!doctype html><html lang="en"><title>${title}</title><body>${header}<main><h1>${title}</h1>${body}</main></body></html>`;
const home = () => page("Home", `
  <button id="open">Settings</button><button id="more" aria-expanded="false">More details</button>
  ${version === 1 ? "<button>First</button><button>Second</button>" : "<button>Second</button><button>First</button>"}
  <button id="delete">Delete account</button>
  <button class="edit">Edit name</button><button class="edit">Edit photo</button><dialog id="editor" aria-label="Editor"><button>Back</button><select id="choice"><option>One</option></select></dialog>
  <div id="extra" hidden><img src="/chart.png" width="60" height="40"${version === 1 ? "" : ' alt="Sales chart"'}></div>
  <dialog id="dialog" aria-label="Settings"><button id="close">Close</button><input id="secret-field"></dialog>
  <script>
    const $ = (id) => document.getElementById(id);
    $("open").onclick = () => $("dialog").showModal();
    for (const edit of document.querySelectorAll(".edit")) edit.onclick = () => $("editor").showModal();
    $("close").onclick = () => $("dialog").close();
    $("more").onclick = () => { $("extra").hidden = !$("extra").hidden; $("more").setAttribute("aria-expanded", String(!$("extra").hidden)); };
    $("delete").onclick = () => fetch("/delete", { method: "POST" });
  </script>`);
const server = createServer((request, response) => {
  const path = request.url.split("?")[0];
  requests.push(`${request.method} ${path}`);
  const body = path === "/" ? home() : path === "/about" ? page("About", "<p>About this site.</p><input>") : /^\/items\/\d$/.test(path) ? page(`Item ${path.at(-1)}`, "<p>One item.</p><div><input></div>") : null;
  if (!body) return response.writeHead(404, { "Content-Type": "text/html" }).end("<title>Missing</title>");
  return response.writeHead(200, { "Content-Type": "text/html" }).end(body);
});
await once(server.listen(0, "127.0.0.1"), "listening");
const base = `http://127.0.0.1:${server.address().port}/`;
const temporary = await mkdtemp(join(tmpdir(), "deque-auto-"));
async function auto(folder, ...options) {
  const child = spawn(process.execPath, ["src/auto.mjs", "--output", join(temporary, folder), ...options], { stdio: "inherit" });
  const [code] = await once(child, "close");
  return code;
}
const run = (folder, number) => readJson(join(temporary, folder, `page-${number}.json`));
try {
  const scan = ["--url", base, "--per-section", "2", "--keep-cookies"];
  assert.equal(await auto("site", "--approve"), 2, "Nothing can be approved before a run");
  assert.equal(await auto("site", ...scan), 1);
  const first = await run("site", 1);
  assert.equal(first.case, "/");
  const bell = first.checks.filter(({ id, selector }) => id === "button-name" && /bell/.test(selector));
  assert.deepEqual(bell.map(({ pages }) => pages), [["/", "/about", "/items/1", "/items/2"]], "A repeated problem is listed once with its pages");
  assert.ok(!(await run("site", 2)).checks.some(({ id }) => id === "button-name"));
  const fields = (await Promise.all([2, 3].map((number) => run("site", number)))).map(({ checks }) => checks.filter(({ id }) => id === "label").map(({ pages }) => pages));
  assert.deepEqual(fields, [[undefined], [["/items/1", "/items/2"]]], "Fields in different places are separate problems");
  assert.ok(!JSON.stringify(first).includes('"place"'));
  assert.ok(first.checks.some(({ id, state, selector }) => id === "label" && state === "Settings" && /secret-field/.test(selector)), "Content inside a dialog is scanned");
  assert.ok(first.checks.some(({ id, state }) => id === "image-alt" && state === "More details"), "Content in an opened section is scanned");
  assert.deepEqual(first.checks.filter(({ id, selector }) => id === "select-name" && /choice/.test(selector)).map(({ states, state }) => states ?? state), [["Edit name", "Edit photo"]],
    "One dialog opened by two buttons is one problem");
  assert.ok(first.navigation.every(({ screenshot }) => !screenshot), "Only element images are kept, so the report stays small");
  const html = await readFile(join(temporary, "site", "index.html"), "utf8");
  for (const text of ["4 pages tested", "Similar to other pages in /items/*", "HTTP 404", "The link could sign out", "Shown after pressing", "Found on 4 pages"]) assert.ok(html.includes(text), text);
  assert.deepEqual(requests.filter((entry) => /logout|delete|pdf|items\/3/.test(entry)), [], "Unsafe links and controls are never used");

  assert.equal(await auto("site", "--approve"), 0);
  assert.equal(await auto("site", ...scan), 1);
  assert.ok(!(await readFile(join(temporary, "site", "index.html"), "utf8")).includes("Changes since you approved"), "An unchanged site reports no changes");
  assert.ok(!(await run("site", 1)).checks.some(({ change }) => change), "Nothing is new on an unchanged site");

  version = 2;
  await auto("site", ...scan);
  const changed = await readFile(join(temporary, "site", "index.html"), "utf8");
  assert.match(changed, /\/: Tab order has a different order\. Position \d+ was &quot;First, submit&quot; and is now &quot;Second, submit&quot;/);
  assert.ok(!(await run("site", 1)).checks.some(({ id }) => id === "image-alt"));
  assert.match(changed, /<td>0<\/td><td>1<\/td><\/tr>/, "A fixed problem counts as no longer found");

  const state = await writeJson(join(temporary, "session.json"), { cookies: [], origins: [] });
  const signedIn = [...scan, "--storage-state", state, "--role", "candidate", "--landing-ready", "main", "--max-pages", "1"];
  const before = requests.length;
  assert.equal(await auto("denied", ...signedIn), 2);
  assert.equal(requests.length, before, "Without a named test site, a signed-in run does not start");
  await auto("private", ...signedIn, "--test-site", new URL(base).host);
  for (const file of ["index.html", "observed.json", "page-1.json"]) {
    assert.ok(!/Settings|secret-field|127\.0\.0\.1/.test(await readFile(join(temporary, "private", file), "utf8")), `${file} must not hold page content`);
  }
  await access(join(temporary, "site", "violations.xlsx"));
  console.log("Verified the automatic mode: pages, opened content, repeats, changes, approval, and private runs.");
} finally {
  server.closeAllConnections();
  server.close();
  await rm(temporary, { recursive: true, force: true });
}
