@AGENTS.md

# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **Components are React** (`.tsx`); `.astro` files only compose pages and layouts.
- **On marketing pages, the header is the one island** (`client:load`): shadcn's navigation menu and
  sheet need React in the browser. Everything else renders to HTML with no framework JS, so a React
  component without a `client:` directive is the default, not the exception.
- **Add shadcn components from here** with `pnpm dlx shadcn@latest add <component>`; it installs
  into `packages/ui`. `src/styles/global.css` imports the shared base and adds only the UK brand:
  its colours, fonts and the `@source` for the flow forms.
