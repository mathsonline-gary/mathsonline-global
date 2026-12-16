# apps/www-uk

The storefront of the `MOL_UK` brand: MathsOnline's UK marketing pages and checkout, in Astro with
React islands. Today it holds the site's layout (header, footer) ported from the earlier WordPress
site, the home and about pages migrated from it, one placeholder per remaining marketing page, and
the new-order form at `/purchase`, rendered from `@workspace/purchase`. The pages' content migrates
from WordPress in issue #32, with the tools in `scripts/wordpress/`. The architecture is in issue #14, narrowed for marketing pages by
`docs/adr/0001-astro-markup-for-marketing-pages.md`.

Copy `.env.example` to `.env`: `API_URL` is the `/api/v2` root. It is public: the build inlines it into
the browser code, so changing it means rebuilding. The
learning platform's origin has a default. Images live in `src/assets/` and go through Astro's image
pipeline; the uploads migrated from WordPress sit flat in `src/assets/images/`.

```bash
pnpm --filter www-uk dev      # dev server on :3002
pnpm --filter www-uk build    # static files in dist/, to serve from any web server or CDN
```

The site is fully static, with no server of its own. Anything that depends on the request, such as
checkout's pricing, loads in the browser from the API (`src/components/Purchase.tsx`). The old
WordPress slugs in `astro.config.mjs` redirect with a meta-refresh page, not a 301, unless the web
server in front adds its own. Pages build as `about.html`; the web server serves `/about` from it
and 301s `/about/` to `/about`, as WordPress does (nginx: `try_files $uri $uri.html =404;` plus
`rewrite ^/(.+)/$ /$1 permanent;`).
