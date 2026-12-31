# Where each address goes

The portfolio, Phoenix examples and blog use separate hosts. The bare domain forwards visitors to `www`.

```mermaid
flowchart LR
    A["mnishiguchi.com"] -->|Redirect| B["www.mnishiguchi.com"]
    B --> C["GitHub Pages · Portfolio"]
    D["phx.mnishiguchi.com"] --> E["Gigalixir · Phoenix examples"]
    F["blog.mnishiguchi.com"] --> G["Hashnode · Blog"]
```

## DNS records

| Name | Type | Points to |
| --- | --- | --- |
| `@` (bare domain) | A | Forwarding service that sends visitors to `www` |
| `www` | CNAME | `mnishiguchi.github.io` |
| `phx` | CNAME | `phx.mnishiguchi.com.gigalixirdns.com` |
| `blog` | CNAME | `hashnode.network` |

Keep GitHub’s TXT record to prove domain ownership. After a change, cached answers may persist until the previous record’s TTL expires.

## Old bookmarks

Hugo [generates redirect pages](../content/_content.gotmpl) for the examples index and nine demos. Each [page](../layouts/example.html) sends the browser to the same path on `phx`. For example, [the old light demo](https://www.mnishiguchi.com/examples/light/) opens [the Phoenix demo](https://phx.mnishiguchi.com/examples/light).

To add a redirect, update the page list and the expected paths in [tools/verify.mjs](../tools/verify.mjs), then run `just check`.
