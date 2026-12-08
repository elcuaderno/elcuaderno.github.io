# elcuaderno.github.io

![Daftar's icon: a panda that writes in a notebook](site/assets/icon.png)

Daftar is a family of native apps for a Markdown vault in a Git repository, on Linux, macOS and Android. This repository is the website of the [elcuaderno](https://github.com/elcuaderno) organisation, served by GitHub Pages at <https://elcuaderno.github.io/>.

## The page

`site/index.html` is one page: what Daftar is, a card for each app, the command line and its MCP server, and the install steps for every platform.

## How it is built

The site is plain HTML and one stylesheet in `site/`, with no build step, no JavaScript, no external fonts and no trackers. The page carries a Content Security Policy that allows only its own images and stylesheet. The colours are Daftar's own: Daylight on light and naz on dark, as the apps' reader has them, with the indigo of the icon.

## Development

You need [just](https://just.systems/), Node.js and pnpm. [lychee](https://lychee.cli.rs/) is optional; without it the link check is skipped.

```bash
just serve   # preview on http://localhost:8000
just ci      # biome (CSS, JSON), html-validate and the link check
just fmt     # format the CSS and JSON
```

CI runs the same checks and lints the Markdown. Every push to `main` deploys `site/` to GitHub Pages, whose source in the repository's settings is **GitHub Actions**.

## The family

| Repository                                                     | What it is                                     |
| -------------------------------------------------------------- | ---------------------------------------------- |
| [daftar-linux](https://github.com/elcuaderno/daftar-linux)     | The Linux app and `daftar-cli`                 |
| [daftar-mac](https://github.com/elcuaderno/daftar-mac)         | The macOS app                                  |
| [daftar-android](https://github.com/elcuaderno/daftar-android) | The Android app                                |
| [homebrew-tap](https://github.com/elcuaderno/homebrew-tap)     | The Homebrew cask and formula                  |
| [.github](https://github.com/elcuaderno/.github)               | The profile, the community files and the brand |

## License

[MIT](LICENSE)
