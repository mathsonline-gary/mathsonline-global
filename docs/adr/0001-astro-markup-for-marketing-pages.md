# 0001. Marketing pages are Astro markup, not React components over JSON content

**Status:** accepted, 2026-12-15. Narrows two parts of issue #14 for marketing pages.

## Context

Issue #14 set two rules for the storefronts:

- `.astro` files only compose pages and layouts, and every component is React, "so the team writes
  one component model" and a brand app could later move to Next.js by rewriting only its `.astro`
  shell.
- Content lives in the repository as MDX or JSON with zod schemas (rule 5).

Issue #32 migrates the UK WordPress/Elementor site into `apps/www-uk`. It has no blog: about nine
static marketing pages, ported once, after which developers edit them in the repository. Under
#14's rules each page would be a JSON file of sections, validated by a zod schema, rendered by React
section components. Those components could not use Astro's `<Image>`, which only works in `.astro`
files, so every image would need a `getImage()` pass in the route.

## Decision

On a storefront's marketing pages:

- A page is an `.astro` file of plain markup, its copy inline, styled with Tailwind and the brand
  theme. A component holds only what is the same everywhere it appears: a section whose content
  is identical on every page (the FAQ, the audience stats), a list whose item markup repeats and
  takes its items as data (testimonial cards), or a primitive such as the CTA link. A section
  whose layout repeats but whose copy differs stays in each page's markup, layout included: it is
  not passed into a shared shell through slots and props. A section used once
  stays in its page. (Amended 2026-12-17: it read "a section used on two or more pages becomes
  an `.astro` component", which produced slot-and-prop shells that hid each page's markup.)
- Static images use Astro's `<Image>` from local assets.
- React is for what hydrates in the browser (`client:*`): the header, interactive sections and the
  flow forms. shadcn primitives from `packages/ui` may render inside `.astro` with no `client:`
  directive.
- There is no content collection, JSON or zod schema for these pages.

The flow forms in `packages/purchase` and the checkout pages are unchanged: React, as #14 says.

## Consequences

- The markup is what ships: no data layer between a page's copy and its HTML, and Astro's image
  pipeline works without plumbing.
- The storefront now has two component models. A move to Next.js would rewrite the marketing pages,
  not only their shell; the checkout, which is where that exit mattered, is still React.
- A future storefront with many pages of one shape (a blog) should use a content collection for
  those pages; this decision is about hand-made marketing pages, not about all content.
