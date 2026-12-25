import path from "node:path";
import { tmpdir } from "node:os";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";

import { buildSite } from "../scripts/build.mjs";
import { navigation, otherPages } from "../src/data/navigation.mjs";

const pages = new Map();
let out;

const all = (markup, pattern) => [...markup.matchAll(pattern)].map((match) => match[1]);

before(async () => {
  out = await mkdtemp(path.join(tmpdir(), "sanas-theme-"));
  for (const name of await buildSite(out)) {
    pages.set(name, await readFile(path.join(out, `${name}.html`), "utf8"));
  }
});

after(() => rm(out, { recursive: true, force: true }));

test("every page in the menu is built", () => {
  const listed = [...navigation.flatMap(({ links }) => links), ...otherPages].map(({ page }) => page);
  assert.deepEqual(listed.toSorted(), [...pages.keys()].toSorted());
});

test("every local link and image exists", () => {
  for (const [name, markup] of pages) {
    for (const link of all(markup, /(?:href|src)="([^"#:]+)(?:#[^"]*)?"/g)) {
      assert.ok(existsSync(path.join(out, link)), `${name} points to ${link}`);
    }
  }
});

test("ids are used once on a page and labels point to them", () => {
  for (const [name, markup] of pages) {
    const ids = all(markup, /\sid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length, `${name} repeats an id`);

    for (const target of all(
      markup,
      /\s(?:for|aria-controls|aria-labelledby|aria-describedby|data-dialog-open)="([^"]+)"/g,
    )) {
      assert.ok(ids.includes(target), `${name} has no #${target}`);
    }
  }
});

test("every image has an alt text", () => {
  for (const [name, markup] of pages) {
    for (const image of all(markup, /(<img[^>]*>)/g)) assert.match(image, /\salt="/, `${name}: ${image}`);
  }
});

test("chart data can be read", () => {
  for (const [name, markup] of pages) {
    for (const data of all(markup, /data-chart(?:-config)?='([^']+)'/g)) {
      const { kind, series = [], labels = [] } = JSON.parse(data.replaceAll("&#39;", "'").replaceAll("&amp;", "&"));
      assert.ok(["line", "bars", "ring", "spark"].includes(kind), `${name} uses ${kind}`);
      series.forEach(({ values }) => assert.equal(values.length, labels.length, `${name} has uneven data`));
    }
  }
});

test("no template value is left empty", () => {
  for (const [name, markup] of pages) {
    assert.doesNotMatch(markup, /undefined|\[object Object\]|NaN/, name);
  }
});

test("light and dark mode define the same colours", async () => {
  const css = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  const [light, dark] = css.split(':root[data-theme="dark"]').map((part) => new Set(all(part, /(--[\w-]+):/g)));
  for (const token of dark) assert.ok(light.has(token), `${token} is missing in light mode`);
  for (const token of light) {
    if (/^--(on-accent|font|r-|rail|bar|gap|ease|fast|slow)/.test(token)) continue;
    assert.ok(dark.has(token), `${token} is missing in dark mode`);
  }
});

test("every chart colour has a token", async () => {
  const css = await readFile(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
  for (const [name, markup] of pages) {
    const charts = all(markup, /data-chart(?:-config)?='([^']+)'/g).join();
    const tones = [...all(charts, /"tone":"?(\w+)/g), ...all(markup, /--chart-(\w+)/g)];
    for (const tone of tones) {
      assert.ok(css.includes(`--chart-${tone}:`), `${name} uses --chart-${tone}`);
    }
  }
});
