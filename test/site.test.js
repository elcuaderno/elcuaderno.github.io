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
    for (const [, src] of read(page).matchAll(/<(?:img src|source [^>]*srcset)="(?:\.\.\/|\/)?([^"]+)"/g)) {
      const limit = src.startsWith("assets/shots/") ? 150_000 : 20_000;
      assert.ok(statSync(new URL(src, site)).size < limit, `${page}: ${src}`);
    }
  }
  assert.ok(readdirSync(new URL("assets/", site)).includes("icon.png"), "the README shows icon.png");
});

test("each page loads the font from this site", () => {
  for (const page of [...pages, "404.html"]) {
    const html = read(page);
    assert.match(html, /font-src 'self'/, page);
    const font = html.match(/<link rel="preload" href="(?:\.\.\/|\/)?([^"]+\.woff2)" as="font"/)?.[1];
    assert.ok(statSync(new URL(font, site)).size < 20_000, page);
  }
  const css = read("assets/site.css");
  for (const [, url] of css.matchAll(/url\('([^']+)'\)/g)) {
    assert.ok(existsSync(new URL(`assets/${url}`, site)), url);
  }
  assert.ok(existsSync(new URL("assets/fonts/OFL.txt", site)), "the font's licence is beside it");
});

/** The relative luminance of a colour such as #faf9f5 (WCAG 2). */
function luminance(colour) {
  const [red, green, blue] = [1, 3, 5].map((at) => {
    const value = Number.parseInt(colour.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

test("each text colour reads at 4.5:1 on each background, light and dark", () => {
  const palettes = [...read("assets/site.css").matchAll(/:root \{([^}]+)\}/g)].map((match) =>
    Object.fromEntries([...match[1].matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((colour) => colour.slice(1))),
  );
  assert.equal(palettes.length, 2);
  for (const palette of palettes) {
    for (const text of ["text", "text-muted", "accent", "link"]) {
      for (const background of ["background", "panel", "code-background"]) {
        const [dark, light] = [luminance(palette[text]), luminance(palette[background])].sort((a, b) => a - b);
        const contrast = (light + 0.05) / (dark + 0.05);
        assert.ok(contrast >= 4.5, `${palette[text]} on ${palette[background]}: ${contrast.toFixed(2)}`);
      }
    }
  }
});
