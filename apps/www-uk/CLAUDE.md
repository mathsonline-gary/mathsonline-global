@AGENTS.md

# apps/www-uk

The `MOL_UK` storefront. The rules every storefront follows are under "Storefronts" in
`../../.claude/CLAUDE.md`; the vocabulary is in `../../CONTEXT.md`. What follows holds for this app.

- **Marketing pages are `.astro` markup** (`docs/adr/0001-astro-markup-for-marketing-pages.md`):
  copy inline, Tailwind, `<Image>` from `src/assets/`; no content collection or JSON for these
  pages. A component holds only what is identical wherever it appears (`AudienceFaq`,
  `AudienceStats`), a list rendered from data (`Testimonials`) or a primitive (`CtaLink`). A
  section whose copy differs per page stays in each page, its layout repeated, never a shell
  filled through slots or props.
- **React is for what hydrates**: the header (`client:load`), interactive sections and the flow
  forms. Reach for HTML and CSS first (`<details>`, scroll-snap); add an island, `client:visible`,
  only when the behaviour needs JS. shadcn primitives render in `.astro` with no `client:` directive.
- **Add shadcn components from here** with `pnpm dlx shadcn@latest add <component>`; it installs
  into `packages/ui`. `src/styles/global.css` imports the shared base and adds only the UK brand:
  its colours, fonts and the `@source` for the flow forms.
