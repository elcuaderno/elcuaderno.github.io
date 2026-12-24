# CLAUDE.md

The website of the elcuaderno organisation, the home of Daftar, on GitHub Pages. `README.md` says what the page holds.

## Rules

- **Plain and static.** HTML, `site/assets/site.css` and one small script, `site/assets/copy.js` (the Copy button on each command block; the pages work without it): no framework, no build step, no external fonts, images or trackers. The CSP `<meta>` allows `'self'` images, styles, fonts and scripts only; loosen it only with a reason.
- **Three pages and a 404.** `site/index.html` (the home page, with Download), `site/start/index.html` (Getting started) and `site/privacy/index.html` (the privacy policy, which Google Play links to; an app or `daftar-cli` that asks a new outside host, or sends something new out, changes it and its date). Link between them as `index.html`, not a bare folder, so lychee checks the fragments; the canonical link and `og:url` name the folder. `site/404.html` is served at any depth, so its paths start with `/`; lychee cannot resolve those without `--root-dir` and skips the page (`lychee.toml`), and the tests check them.
- **Download links go to `releases/latest`**, never a fixed version.
- **The colours are Daftar's** (Daylight, and the soft naz on dark, in `web/src/reader.css` of daftar-mac): paper, ink, hairlines and one accent, for the h1 and the buttons. The icon's violet stays in the icon. Text keeps 4.5:1 contrast in both themes, which `test/site.test.js` computes. Two values are the site's own choice: the h1 on dark is the accent, and the links are the palettes' blue.
- **Few boxes.** Space, type and hairlines divide the page; only a download is a card. A command wraps and is never cut off.
- **The headings are in Literata**, `site/assets/fonts/literata-600.woff2`, cut from google/fonts' `Literata[opsz,wght].ttf` with `uvx --from 'fonttools[woff]'`: `fonttools varLib.instancer Literata.ttf wght=600 opsz=28 -o cut.ttf`, then `pyftsubset cut.ttf --flavor=woff2 --layout-features=kern,liga,mark,mkmk,ccmp,locl --unicodes=U+0020-007E,U+00A0,U+00A9,U+00AB,U+00B7,U+00BB,U+00C0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026`. A heading with another letter needs it in that list. Each page preloads the font, and `font-display: optional` keeps the text from moving.
- **The icon is the brand's** (`brand/` in elcuaderno/.github); `site/favicon.svg` (the browser tab and the header) is its `icon-small.svg`, `site/favicon.png` is the same at 64 pixels for a browser without SVG icons, and `site/assets/social-preview.png` is its `social/website.png`. `site/assets/icon-320.webp` (the hero) and `icon.png` (the README) are cut from `icon.png`: `sips -c 940 940 icon.png --out crop.png`, then `cwebp -q 85 -resize 320 320 crop.png -o icon-320.webp`.
- **A new repository in the organisation gets an entry or a line in `index.html`** and a row in the README's table, linked as `https://github.com/elcuaderno/<name>`.
- **Install steps match the apps' READMEs** and the tap's: a change to a package name or a tap changes them here too.
- **This repository is public.** No email address, token, key or note from a real vault.

## Commands

`just ci` runs biome (CSS, JSON, JavaScript), html-validate, the tests (`test/`, Node's own runner) and lychee (skipped when it is not installed). `just fmt` formats. `just serve` previews.
