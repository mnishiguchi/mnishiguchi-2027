import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const live = process.argv.includes("--live");
const site = "https://www.mnishiguchi.com";
const demos = [
  "", "/light", "/sandbox", "/sales", "/flights", "/boats",
  "/servers", "/donations", "/volunteers", "/bookings",
];

async function get(path) {
  if (!live) {
    return readFile("public" + path + (path.endsWith("/") ? "index.html" : ""), "utf8");
  }
  const response = await fetch(site + path, { signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

if (live) {
  const apex = await fetch("https://mnishiguchi.com/", {
    redirect: "manual", signal: AbortSignal.timeout(15000),
  });
  assert.equal(apex.status, 301);
  assert.equal(new URL(apex.headers.get("location")).href, site + "/");
}

const home = await get("/");
assert.match(home, /<title>Masatoshi Nishiguchi<\/title>/);
const styles = [...home.matchAll(/<link rel="?stylesheet"? href="?([^" >]+)/g)];
assert.equal(styles.length, 3, "Expected three stylesheets");
for (const [, path] of styles) {
  assert.match(path, /^\/css\//);
  assert.match(await get(path), /\{/, path);
}

for (const demo of demos) {
  const path = "/examples" + demo;
  const html = await get(path + "/");
  assert.ok(html.includes('content="0;url=https://phx.mnishiguchi.com' + path + '"'), path);
}
console.log(live ? "Live site" : "Production build", "OK — homepage, CSS and 10 redirect pages");
