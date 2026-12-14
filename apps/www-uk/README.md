# apps/www-uk

The storefront of the `MOL_UK` brand: MathsOnline's UK marketing pages and checkout, in Astro with
React components. Today it is an empty scaffold with one placeholder page; the pages port from the
existing UK marketing site in their own issues. The architecture is in issue #14.

```bash
pnpm --filter www-uk dev      # dev server on :4321
pnpm --filter www-uk build    # prerendered pages plus a Node server entry in dist/server/entry.mjs
```

Pages are prerendered by default. A page that must render on demand, such as checkout, opts out
with `export const prerender = false`.
