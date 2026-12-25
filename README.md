# elcuaderno.github.io

![Daftar's icon: a panda that writes in a notebook](site/assets/icon.png)

Daftar is a family of native apps for a Markdown vault in a Git repository, on Linux, macOS and Android. This repository is the website of the [elcuaderno](https://github.com/elcuaderno) organisation, served by GitHub Pages at <https://elcuaderno.github.io/>.

## The pages

`site/index.html` is the home page: what Daftar is, an entry for each app, the command line and its MCP server, and a Download card for each platform. `site/start/index.html` is Getting started: open a vault in Git, Obsidian's syntax, sync, `daftar-cli check`, `fmt` and `lint`, the MCP server, and the settings. `site/privacy/index.html` is the privacy policy of every app, which Google Play links to. `site/404.html` is what GitHub Pages shows for an address with no page.

## How it is built

The site is plain HTML, one stylesheet and one small script in `site/`, with no build step, no request to any other host and no trackers. The script, `assets/copy.js`, adds a Copy button to each command block; the pages work without it. Each page carries a Content Security Policy that allows only its own images, font, stylesheet and script. The colours are Daftar's own, as the apps' reader has them: Daylight on light, and the soft naz on dark. The headings are in [Literata](https://github.com/googlefonts/literata), as in the apps, from a small Latin subset in `site/assets/fonts/` under the SIL Open Font License 1.1 (`OFL.txt` beside it).

## Development

You need [just](https://just.systems/), Node.js and pnpm. [lychee](https://lychee.cli.rs/) is optional; without it the link check is skipped.

```bash
just serve   # preview on http://localhost:8000
just ci      # biome (CSS, JSON, JavaScript), html-validate, the tests and the link check
just test    # the tests alone
just fmt     # format the CSS, JSON and JavaScript
```

CI runs the same checks and lints the Markdown and the workflows. Every push to `main` runs them, and when they pass deploys `site/` to GitHub Pages, whose source in the repository's settings is **GitHub Actions**.

## The family

| Repository                                                     | What it is                                     |
| -------------------------------------------------------------- | ---------------------------------------------- |
| [daftar-linux](https://github.com/elcuaderno/daftar-linux)     | The Linux app and `daftar-cli`                 |
| [daftar-mac](https://github.com/elcuaderno/daftar-mac)         | The macOS app                                  |
| [daftar-android](https://github.com/elcuaderno/daftar-android) | The Android app                                |
| [homebrew-tap](https://github.com/elcuaderno/homebrew-tap)     | The Homebrew cask and formula                  |
| [bocetos](https://github.com/elcuaderno/bocetos)               | Design proposals, each as a page and a PDF     |
| [muestra](https://github.com/elcuaderno/muestra)               | A sample vault of invented notes               |
| [.github](https://github.com/elcuaderno/.github)               | The profile, the community files and the brand |

## License

[MIT](LICENSE). The font in `site/assets/fonts/` is under the [SIL Open Font License 1.1](site/assets/fonts/OFL.txt).
