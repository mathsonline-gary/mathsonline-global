# apps/www-uk

The storefront of the `MOL_UK` brand: MathsOnline's UK marketing pages and checkout, in Astro with
React islands. Today it holds the site's layout (header, footer) ported from the earlier WordPress
site, the home and about pages migrated from it, one placeholder per remaining marketing page, and
the new-order form at `/purchase`, rendered from `@workspace/purchase`. The pages' content migrates
from WordPress in issue #32, with the tools in `scripts/wordpress/`. The architecture is in issue #14, narrowed for marketing pages by
`docs/adr/0001-astro-markup-for-marketing-pages.md`.

Copy `.env.example` to `.env`: `API_URL` is the `/api/v2` root, read at runtime on the server. The
learning platform's origin has a default. Images live in `src/assets/` and go through Astro's image
pipeline; the uploads migrated from WordPress keep their `YYYY/MM/<name>` path under
`src/assets/uploads/`.

```bash
pnpm --filter www-uk dev      # dev server on :3002
pnpm --filter www-uk build    # prerendered pages plus a Node server entry in dist/server/entry.mjs
```

Pages are prerendered by default. A page that must render on demand, such as checkout, opts out
with `export const prerender = false`.
