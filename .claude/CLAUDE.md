# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

A Turborepo monorepo for **v2 only**: the OpenAPI description of `/api/v2`, the applications that
implement and consume it, and one task graph covering all of them. Nothing here serves `/api/v1`.

`CONTEXT.md` at the root is the project's glossary. Read it before naming anything in domains.

## Layout

Each application's own conventions live in its `CLAUDE.md` or `README.md`. Read that file before
working inside one; this file holds only what is true across the whole repository.

A placeholder is a directory holding a README and no `package.json`, so pnpm and Turborepo skip it
until there is an application to build. Do not scaffold one speculatively.

**`packages/ui` holds the shadcn primitives and nothing else.** What an app composes from them (a
header, a pricing table) stays in that app, or in `packages/purchase` for the flow forms, until a
second caller exists. `packages/ui/README.md` says how brands that look different share it.

## Storefronts

A storefront (`apps/www-<market slug>`, see `CONTEXT.md`) is one brand's marketing pages and
checkout, in Astro with React components. Membership v2 (`apps/api-v2`) is the only service behind
it. Issue #14 holds the architecture; these rules bind every storefront:

1. **A storefront holds no business data.** No database, no queue. Anything that needs persistence
   or business rules belongs to membership, or to whichever system owns that data.
2. **Only membership talks to the learning platform** (the application named `au`, not the market
   slug). A storefront never calls it.
3. **A storefront names its brand.** It sends its brand code on every request to membership. No
   credential ties a caller to one brand, so one storefront can later serve several brands.
4. **Membership computes every price.** A storefront sends a pricing code and optional promotion or
   renewal coupon codes, never an amount.
5. **No member area.** Payment methods and invoices go to the Stripe Customer Portal, the learning
   account to the learning platform.
6. **A storefront holds only its own pages, layouts and content.** The flow forms and the shadcn
   primitives are the exceptions: they live in `packages/purchase` (#18) and `packages/ui` from the
   first storefront. Anything else a second storefront needs moves to `packages/` when that
   storefront arrives, not before.

**A storefront's port is 3000 plus its brand's id** in membership: `www-uk` (`MOL_UK`, id 2) is
3002, `www-us` (`MOL_US`, id 4) will be 3004. Set it as `server.port` in the app's
`astro.config.mjs`.

## The description leads the implementation

**The description is written first, and the implementation follows it.** A route, controller or
FormRequest is only complete once it matches the description. The description is hand-maintained,
never generated from code. `packages/openapi-v2/README.md` is the authority on its layout and
conventions: read it before adding a path or component.

## Commands

Run tasks through the task graph from the repository root (`pnpm turbo run …`), scoping with
`--filter`. The gate is `pnpm turbo run lint check-types test build`; CI runs it on every pull
request to `develop` or `main`, scoped with `--affected`.

Point an app at `pnpm mock` with `API_URL=http://127.0.0.1:4010`, with no `/api/v2` prefix: Prism
mounts paths at the root.

Every package joins the graph through its `package.json` scripts, whatever language it is written
in.

`git commit --no-verify` skips the pre-commit gate: for work-in-progress branch commits, never for
a red `main`.

CI uses no secrets, so pull requests from forks run it. `.github/workflows/**` is a turbo
`globalDependencies` entry, so a pull request that changes the workflow runs the whole graph.

## Dependencies

**A dependency used by two or more packages goes through the catalog** in `pnpm-workspace.yaml`,
and each of those packages declares it as `catalog:`, so one change upgrades every package. So
does one that must resolve to a single copy once a second app arrives (`react`, `react-dom`, their
types, `typescript`, `tailwindcss`: two Reacts break hooks at runtime), and one that must move in
step with another package's dependency, and one every storefront will use (`astro` and its
integrations): it enters the catalog with the first storefront, so the next one starts on the same
version. Any other dependency one package uses stays in that package's `package.json`. An entry
stays in the catalog when its use drops back to one package: moving it out and in again is churn,
not information.

**Every version is exact**, in the catalog and in each `package.json`: no `^` or `~`. Tools that
write `package.json` themselves (`shadcn add`, `astro add`) write `^`, so remove it by hand after
running them.

When a tool does not yet support a dependency's newest major, pin the latest version it does
support and say why in a comment beside the catalog entry.

## Tests

A TypeScript test sits beside the module it covers, as `<module>.test.ts`: no `__tests__/` or
`tests/` directory. PHP tests follow Laravel's layout under `tests/Feature/` and `tests/Unit/`.
A package without tests has no `test` script; it gains both with its first test.
