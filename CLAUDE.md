# CLAUDE.md

The website of the elcuaderno organisation, the home of Daftar, on GitHub Pages. `README.md` says what the page holds.

## Rules

- **Plain and static.** HTML, `site/assets/site.css` and one small script, `site/assets/copy.js` (the Copy button on each command block; the pages work without it): no framework, no build step, no external fonts, images or trackers. The CSP `<meta>` allows `'self'` images, styles and scripts only; loosen it only with a reason.
- **Three pages and a 404.** `site/index.html` (the home page, with Download), `site/start/index.html` (Getting started) and `site/privacy/index.html` (the privacy policy, which Google Play links to; an app or `daftar-cli` that asks a new outside host, or sends something new out, changes it and its date). Link between them as `index.html`, not a bare folder, so lychee checks the fragments; the canonical link and `og:url` name the folder. `site/404.html` is served at any depth, so its paths start with `/`; lychee cannot resolve those without `--root-dir` and skips the page (`lychee.toml`), and the tests check them.
- **Download links go to `releases/latest`**, never a fixed version.
- **The colours are Daftar's** (Daylight and naz in `web/src/reader.css` of daftar-linux), with the indigo of the icon; keep text at 4.5:1 contrast in both themes.
- **The icon is the brand's** (`brand/` in elcuaderno/.github); `site/assets/icon-320.webp` (the hero), `icon-64.webp` (the header), `icon.png` (the README) and `site/favicon.png` are cut from it: `sips -c 940 940 icon.png --out crop.png`, then `cwebp -q 85 -resize 320 320 crop.png -o icon-320.webp`.
- **A new repository in the organisation gets a card or a line in `index.html`** and a row in the README's table, linked as `https://github.com/elcuaderno/<name>`.
- **Install steps match the apps' READMEs** and the tap's: a change to a package name or a tap changes them here too.
- **This repository is public.** No email address, token, key or note from a real vault.

## Commands

`just ci` runs biome (CSS, JSON, JavaScript), html-validate, the tests (`test/`, Node's own runner) and lychee (skipped when it is not installed). `just fmt` formats. `just serve` previews.
