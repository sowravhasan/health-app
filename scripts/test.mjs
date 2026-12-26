import assert from "node:assert/strict";
import { tools, solve, refs } from "../lib/data.mjs";
import { articles } from "../lib/guides.mjs";
import { pages } from "../lib/catalog.mjs";
import fs from "node:fs";
const expected =
  "24.22 24.22 65.94 24 0.82 0.48235 53.47 52.5 -2.67 71.87 2,229.5 1,592.5 100 240 300 350 600 1.5 18.26 25 29.7 1.85 11.33 30 350 6:00 31:15 2.33 4.2 70.42 108 6:00 12 10 5 15 150 7:40 360 20 48 72 28 150 7_h_30 22:40 87.5 7.29 03:15 4 71.43 172.72 154.32 37 200.77 8.45 4.99 6.44".split(
    " ",
  );
assert.equal(tools.length, expected.length);
for (const [i, t] of tools.entries()) {
  const v = t.inputs.map((x) => x.value);
  assert.equal(solve(t, v)[0], expected[i].replaceAll("_", " "), t.id);
  assert(refs[t.source]);
  for (let j = 0; j < v.length; j++)
    assert.throws(() => solve(t, v.with(j, "")), t.id);
}
const run = (id, ...args) =>
  solve(
    tools.find((t) => t.id === id),
    args,
  );
assert.equal(run("bmi", 200, 100)[2], "Overweight");
assert.equal(run("bmi", 200, 74)[2], "Healthy weight");
assert.equal(run("bmi", 200, 120)[2], "Obesity");
assert.equal(run("body-fat", 170, 85, "Female")[0], "36");
assert.equal(run("resting-energy", 70, 170, 35, "Female")[0], "1,426.5");
assert.throws(() => run("macro", 2000, 50, 60));
assert.throws(() => run("sleep-duration", "23:00", "00:00", 50, 20));
assert.throws(() => run("barbell", 10, 20, 0));
for (const a of articles)
  assert(
    a.action &&
      a.example &&
      refs[a.source] &&
      tools.some((t) => t.id === a.tool),
  );
assert.equal(new Set(pages.map((x) => x.path)).size, pages.length);
if (process.argv.includes("--export")) {
  const xml = fs.readFileSync("out/sitemap.xml", "utf8");
  assert(xml.startsWith("<?xml"));
  const titles = new Set();
  for (const { path } of pages) {
    assert(
      xml.includes("<loc>https://healthcalcpro.netlify.app" + path + "</loc>"),
    );
    const doc = fs.readFileSync("out" + path + "index.html", "utf8");
    assert.equal(doc.match(/<h1[ >]/g)?.length, 1, path);
    assert(
      doc.includes('href="https://healthcalcpro.netlify.app' + path + '"'),
      path,
    );
    titles.add(doc.match(/<title[^>]*>(.*?)<\/title>/)[1]);
    for (const [, link] of doc.matchAll(/<a [^>]*href="(\/[^"]*)"/g))
      assert(
        link === "/rss.xml" || link === "/sitemap.xml" || pages.some((p) => p.path === link),
        path + " to " + link,
      );
  }
  assert.equal(titles.size, pages.length);
}
console.log(
  tools.length,
  "examples, invalid inputs, edge cases and",
  pages.length,
  "routes verified",
);
