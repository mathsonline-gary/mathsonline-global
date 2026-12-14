# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **It owns** the UK brand's pages, layouts and content, and nothing else.
- **It must not** hold a brand code. The brand comes from the API key membership v2 issued it.
- **Components are React** (`.tsx`); `.astro` files only compose pages and layouts.
- **ESLint does not read `.astro` files** (base config only); `astro check` type-checks them. Add
  `eslint-plugin-astro` with the first ported page.
- **Pages are prerendered** unless they set `export const prerender = false`.
- Read the docs for the pinned Astro major (see `pnpm-workspace.yaml`) before using an Astro API;
  APIs differ between majors.
