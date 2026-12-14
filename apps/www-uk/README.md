# apps/www-uk

The storefront of the `MOL_UK` brand: MathsOnline's UK marketing pages and checkout, in Astro with
React components. Today it holds the site's layout (header, footer) ported from the earlier
marketing site, and one placeholder per page; each page's content ports in its own issue. The
architecture is in issue #14.

Copy `.env.example` to `.env` to point the build at another image bucket or learning platform.

```bash
pnpm --filter www-uk dev      # dev server on :4321
pnpm --filter www-uk build    # prerendered pages plus a Node server entry in dist/server/entry.mjs
```

Pages are prerendered by default. A page that must render on demand, such as checkout, opts out
with `export const prerender = false`.
