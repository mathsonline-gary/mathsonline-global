@AGENTS.md

# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **It owns** the UK brand's pages, layouts and content, and nothing else.
- **It holds its brand code**, `MOL_UK`, and sends it on every request to membership v2.
- **Components are React** (`.tsx`); `.astro` files only compose pages and layouts.
- **ESLint does not read `.astro` files** (base config only); `astro check` type-checks them. Add
  `eslint-plugin-astro` with the first ported page.
- **Pages are prerendered** unless they set `export const prerender = false`.
