# 0001 Host the Hugo site on GitHub Pages

Accepted December 31, 2026.

Hugo builds the portfolio as static files. GitHub Pages can serve them without an app server or database.

The [interactive examples](../dns.md) run separately, so maintenance on them leaves the portfolio online.

## Migration notes

On December 31, 2026, we verified domain ownership with GitHub, moved `www` to GitHub Pages and confirmed that the bare domain forwarded over HTTPS. We kept the [old example URLs](../dns.md#old-bookmarks) working through redirect pages.

At cutover, the Phoenix host reached Gigalixir with an expired HTTPS certificate. The remaining check was to open a demo and sign in after renewal. The portfolio checks only verify the redirect destinations.
