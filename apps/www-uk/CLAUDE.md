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
- **React is for what hydrates**: interactive sections and the flow forms. Reach for HTML and CSS
  first (`<details>`, scroll-snap), then a Starwind component; add an island, `client:visible`,
  only when the behaviour needs React.
- **Starwind UI for this app's own pages**, installed as source in `src/components/starwind` with
  `pnpm dlx starwind@latest add <component>`. The header is Astro, on Starwind's navigation menu
  and sheet. A Field needs an owning `Form.Root` (`@starwind-ui/astro/form`), or it shows native
  validity errors on load.
- **The flow forms stay shadcn**: `/purchase` renders `packages/purchase`, built on `packages/ui`.
  Add shadcn components from here with `pnpm dlx shadcn@latest add <component>`; it installs into
  `packages/ui`.
- **Two stylesheets, one brand.** `src/styles/starwind.css` is the Tailwind entry for
  `BaseLayout` (Starwind's theme); `src/styles/purchase.css` is the entry for `PurchaseLayout`
  (the shared shadcn base and the `@source` for the flow forms). Both import `brand.css` (UK
  colours, fonts, utilities) and map their own semantic tokens to it in `:root`.
