@AGENTS.md

# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **It owns** the UK brand's pages, layouts and content, and nothing else.
- **It holds its brand code**, `MOL_UK`, and sends it on every request to membership v2.
- **Components are React** (`.tsx`); `.astro` files only compose pages and layouts.
- **ESLint reads `.astro` files** through `eslint-plugin-astro`; `astro check` type-checks them.
- **On marketing pages, the header is the one island** (`client:load`): shadcn's navigation menu and sheet need React
  in the browser. Everything else renders to HTML with no framework JS, so a React component
  without a `client:` directive is the default, not the exception.
- **shadcn components come from `@workspace/ui`.** Run `pnpm dlx shadcn@latest add <component>` here;
  it installs into `packages/ui`. `src/styles/global.css` imports the shared base and adds only the
  UK brand: its colours, fonts and the `@source` for the flow forms.
- **Configuration is `astro:env`**, declared in `astro.config.mjs`: `API_URL` (the `/api/v2` root, a
  server secret), `PUBLIC_ASSETS_URL` (marketing images) and `MATHSONLINE_AU_URL` (the learning
  platform, for login links). The last two have defaults.
- **Pages are prerendered** unless they set `export const prerender = false`.
