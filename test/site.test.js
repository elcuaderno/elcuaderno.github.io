import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";

const site = new URL("../site/", import.meta.url);
const read = (path) => readFileSync(new URL(path, site), "utf8");
const pages = ["index.html", "start/index.html", "privacy/index.html"];

for (const page of pages) {
  test(`${page} has one address for search engines and for social sites`, () => {
    const html = read(page);
    const address = `https://elcuaderno.github.io/${page.replace("index.html", "")}`;
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)">/)?.[1], address);
    assert.equal(html.match(/<meta property="og:url" content="([^"]+)">/)?.[1], address);
  });

  test(`${page} has no command that holds an unfinished value`, () => {
    for (const [, command] of read(page).matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)) {
      assert.doesNotMatch(command, /…/);
    }
  });
}

test("404.html works at any depth, and its paths are there", () => {
  const targets = [...read("404.html").matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const target of targets.filter((target) => !target.startsWith("https://") && target !== "#main")) {
    assert.match(target, /^\//);
    const [path, fragment] = target.slice(1).split("#");
    const file = path || "index.html";
    assert.ok(existsSync(new URL(file, site)), target);
    if (fragment) assert.ok(read(file).includes(`id="${fragment}"`), target);
  }
});

test("the pictures a page loads are light", () => {
  for (const page of [...pages, "404.html"]) {
    for (const [, src] of read(page).matchAll(/<img src="(?:\.\.\/|\/)?([^"]+)"/g)) {
      assert.ok(statSync(new URL(src, site)).size < 20_000, `${page}: ${src}`);
    }
  }
  assert.ok(readdirSync(new URL("assets/", site)).includes("icon.png"), "the README shows icon.png");
});
