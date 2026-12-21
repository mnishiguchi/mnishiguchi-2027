# Masatoshi Nishiguchi

A single-page Hugo portfolio based on the original Phoenix homepage. The site uses Bulma 1.0.4 and BEM classes for its custom CSS. Bulma is served locally with its license in `assets/css/vendor/`.

## Developer commands

With mise and Just installed, run `mise install` to install Hugo 0.172.2 from `.tool-versions`.

- `just dev` starts the local preview server.
- `just build` builds a minified site and stops on Hugo warnings.
- `just check` builds the site and runs the Playwright smoke test.
- `just test` runs the Playwright homepage smoke test.

The Playwright config uses an installed Playwright Chromium build, or falls back to common Linux system Chrome or Chromium paths. If neither is installed, run `mise exec -- npx playwright install chromium`. Playwright needs Node.js 20 or newer.

Edit `content/_index.md` for the Japanese name and profile links. The original introduction and layout live in `layouts/home.html`, with custom styles in `assets/css/portfolio.css`. The SVG line-drawing CSS and animation source are copied unchanged from the Phoenix app. Hugo publishes to `public/`.

CI builds the site and runs the Playwright homepage smoke test on pushes to `main` and on pull requests.

## GitHub Pages

Set the repository’s **Settings → Pages → Source** to **GitHub Actions**. The included workflow builds and deploys on pushes to `main` and can also be run manually. It takes the site URL from GitHub Pages, including the repository path or custom domain. [Hugo’s GitHub Pages guide](https://gohugo.io/host-and-deploy/deploy-to-github-pages/)

When ready to move `mnishiguchi.com`, verify the domain in GitHub, set it under **Settings → Pages → Custom domain**, and then switch DNS from Gigalixir to GitHub Pages. Enable HTTPS after GitHub provisions the certificate and rerun the workflow to rebuild the site with the custom URL. [GitHub’s custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
