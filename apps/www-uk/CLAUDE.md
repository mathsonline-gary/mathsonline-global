@AGENTS.md

# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **It owns** the UK brand's pages, layouts and content, and nothing else.
- **It must not** hold a brand code. The brand comes from the API key membership v2 issued it.
- **Components are React** (`.tsx`); `.astro` files only compose pages and layouts.
- **ESLint reads `.astro` files** through `eslint-plugin-astro`; `astro check` type-checks them.
- **The header is the one island** (`client:load`): shadcn's navigation menu and sheet need React
  in the browser. Everything else renders to HTML with no framework JS, so a React component
  without a `client:` directive is the default, not the exception.
- **shadcn components live in `src/components/ui/`**, in `apps/purchase`'s `base-nova` style.
- **Configuration is `astro:env`**, declared in `astro.config.mjs`: `PUBLIC_ASSETS_URL` (marketing
  images) and `MATHSONLINE_AU_URL` (the learning platform, for login links). Both have defaults.
- **Pages are prerendered** unless they set `export const prerender = false`.
