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

**Each package declares its own dependencies by default**, a storefront's framework and its
integrations included (`astro`, `@astrojs/*`), so one app upgrades without the others following.

**The catalog holds only what must resolve to one version**, not whatever two packages happen to
use. It is the single default `catalog:` in `pnpm-workspace.yaml`, grouped by comments that say
why: the React runtime and types (`packages/ui` and `packages/purchase` ship `.tsx` that each app
compiles, so a second copy breaks hooks or JSX types), Tailwind (the UI package's CSS imports
`tailwindcss` while the app's Vite plugin compiles it), and the shared dev tooling (`typescript`,
`eslint`, `vitest`, so every package lints, type-checks and tests alike). A package uses an entry
as `catalog:`.

**No named catalogs for grouping.** They are for one case: a major migrating piecemeal, when some
apps take a new major of a catalog entry and others cannot yet. The default catalog keeps the old
major, and the apps that move first use a named catalog for the new one (`catalog:react20`), never
a hand pin. While both majors live, the shared packages declare a peer range covering both, pass
`check-types` and tests under each, and every app still loads one React. When the last app moves,
the default catalog takes the new major and the named catalog is deleted.

**Root-only tools** (prettier and its plugins, husky, lint-staged, turbo) stay in the root
`package.json`, not in the catalog.

**A shared package declares what its consumer must provide as a peer**, starting at the version it
is tested against, and also as a dev dependency for its own tests: `react`/`react-dom` in
`packages/ui` and `packages/purchase`, `eslint` in `@workspace/eslint-config`, each as `catalog:`.
Internal packages are `workspace:*`.

**Every npm version is `^x.y.z`**, the form `pnpm add`, `astro add` and `shadcn add` write. `^` holds a
`0.x` dependency to its minor. `pnpm-lock.yaml`, installed with `--frozen-lockfile` in CI, fixes
the exact resolved versions.

**A dependency held below a major** keeps its range on the old major, with a comment beside it
naming the blocker and a Dependabot `ignore` for its `version-update:semver-major` in
`.github/dependabot.yml`. Remove both when the blocker clears.

## Tests

A TypeScript test sits beside the module it covers, as `<module>.test.ts`: no `__tests__/` or
`tests/` directory. PHP tests follow Laravel's layout under `tests/Feature/` and `tests/Unit/`.
A package without tests has no `test` script; it gains both with its first test.
