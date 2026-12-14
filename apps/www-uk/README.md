# apps/www-uk

The storefront of the `MOL_UK` brand: MathsOnline's UK marketing pages and checkout, in Astro with
React components. Today it has a placeholder home page and the new-order form at `/purchase`, rendered from
`@workspace/purchase`; the marketing pages port from the existing UK marketing site in their own
issues. The architecture is in issue #14.

Copy `.env.example` to `.env`: `API_URL` is the `/api/v2` root, read at runtime on the server.

```bash
pnpm --filter www-uk dev      # dev server on :3002
pnpm --filter www-uk build    # prerendered pages plus a Node server entry in dist/server/entry.mjs
```

Pages are prerendered by default. A page that must render on demand, such as checkout, opts out
with `export const prerender = false`.
