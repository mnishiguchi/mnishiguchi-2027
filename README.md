# Masatoshi Nishiguchi

[www.mnishiguchi.com](https://www.mnishiguchi.com) is my portfolio, built with Hugo and hosted on GitHub Pages.

## Preview locally

Install [mise](https://mise.jdx.dev/) and [just](https://just.systems/), then run these commands from the project folder.

```sh
just setup   # Install dependencies on the first run
just dev     # Start the preview server
```

On Linux, setup reuses an installed Chrome or Chromium browser when available.

Open [localhost:1313](http://localhost:1313/). The preview updates as you edit.
Run `just` to see all available commands.

## Where to edit

| To change | Edit |
| --- | --- |
| Japanese name and profile links | [content/_index.md](content/_index.md) |
| Introduction and page layout | [layouts/home.html](layouts/home.html) |
| Colors, spacing and typography | [portfolio.css](assets/css/portfolio.css) |
| Portrait outline and animation | [SVG path](layouts/home.html) and [line-drawing.css](assets/css/line-drawing.css) |
| Phoenix example redirects | [Page list](content/_content.gotmpl), [redirect template](layouts/example.html) and [expected destinations](tools/verify.mjs) |

## Check and publish

1. Run `just check` to build with the production URL, check the generated pages and run the browser tests.
2. Push to `main` with `git push origin main`. GitHub Actions runs [CI](.github/workflows/ci.yml) and [deploys to GitHub Pages](.github/workflows/pages.yml) independently.
3. After [deployment](https://github.com/mnishiguchi/mnishiguchi-2027/actions/workflows/pages.yml), run `just verify` to check the live site and the bare domain redirect.

Hugo generates the example redirects only for `www.mnishiguchi.com`, so they appear in `just build` and `just check` but are absent from `just dev`. `just check` and `just verify` validate redirect destinations without opening the Phoenix demos.

## Hosting

[DNS records and redirects](docs/dns.md) · [Why GitHub Pages](docs/adr/0001-portfolio-hosting.md)
