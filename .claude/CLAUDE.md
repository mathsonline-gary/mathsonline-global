# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

A Turborepo monorepo for **v2 only**. It holds the OpenAPI description of `/api/v2`, the applications
that implement and consume it, and one task graph covering all of them. Nothing here serves `/api/v1`.

`CONTEXT.md` at the root is the project's glossary. Read it before naming anything in domains.

## Layout

Each application's own conventions live in its `CLAUDE.md` or `README.md`. Read that file before
working inside one; this file holds only what is true across the whole repository.

A placeholder is a directory holding a README and no `package.json`, so pnpm and Turborepo skip it
until there is an application to build. Do not scaffold one speculatively.

The description is a workspace package like any other, so it lives under `packages/` and Turborepo
picks it up from the `packages/*` glob. Both it and the back end carry the version in their name,
because an unversioned `api` would invite the question of which version it serves.

**`packages/ui` holds the shadcn primitives and nothing else.** Every front end and
`packages/purchase` import them from `@workspace/ui`, and `shadcn add` run inside an app installs
there (the monorepo layout in shadcn's docs). It ships the base styles every brand shares; each app
owns its brand's tokens and fonts. What an app composes from the primitives (a header, a pricing
table) stays in that app, or in `packages/purchase` for the flow forms, until a second caller
exists. `packages/ui/README.md` says how brands that look different share it.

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
3002, `www-us` (`MOL_US`, id 4) will be 3004. Every storefront can then run at once without
clashing. Set it as `server.port` in the app's `astro.config.mjs`.

## The description leads the implementation

**The description is written first, and the implementation follows it.** A route, controller or
FormRequest is only complete once it matches the description. The description is hand-maintained,
never generated from code.

- `packages/openapi-v2/dist/` (bundle, generated types, HTML docs) is generated and gitignored.
  Never edit or commit it.
- `@workspace/api-client` is the only place that imports the generated types, so a breaking
  description change produces one compile error rather than one per call site. Apps import the
  client, never `@workspace/openapi-v2/types` directly.
- The description package holds the description and its generated output only. Type generation
  belongs there because a package builds from its dependency's output, not its source.
- `createApiClient` is a factory and must stay one. A module-level client on the server carries one
  request's credentials into the next request; build a client per request.
- `packages/openapi-v2/README.md` is the authority on the description's layout and conventions. Read
  it before adding a path or component; `packages/api-client/README.md` covers the client.

## Commands

Run everything through the task graph from the repository root. There is no CI yet, so this and the
pre-commit hook are the only things that run the gate.

```bash
pnpm turbo run lint check-types test build   # the gate
pnpm mock                                    # Prism mock server over the description, on :4010
```

`pnpm install` bootstraps (pnpm workspaces, Node 26); the rest are `package.json` scripts.

`mock` is deliberately not part of `dev`: an app pointed at a real back end should not also spin up
a mock. Point an app at it with `API_URL=http://127.0.0.1:4010` — no `/api/v2` prefix, because
Prism mounts paths at the root. See `packages/openapi-v2/README.md`.

Scope to one package with `--filter`, e.g. `pnpm turbo run build --filter=@workspace/openapi-v2`.

Every package joins the graph through its `package.json` scripts, whatever language it is written
in. Add the CI commands here when a workflow lands (issue #1).

## Dependencies

**A dependency used by two or more packages goes through the catalog** in `pnpm-workspace.yaml`,
and each of those packages declares it as `catalog:`, so one change upgrades every package. So
does one that must resolve to a single copy once a second app arrives (`react`, `react-dom`, their
types, `typescript`, `tailwindcss`: two Reacts break hooks at runtime), and one that must move in
step with another package's dependency, and one every storefront
will use (`astro` and its integrations): it enters the catalog with the first storefront, so the
next one starts on the same version. Any other dependency one package uses stays in that package's
`package.json`. An entry stays in the catalog when its use drops back to one package: moving it out
and in again is churn, not information.

**Every version is exact**, in the catalog and in each `package.json`: no `^` or `~`. The lockfile
already makes installs reproducible; exact versions make the manifest say what runs, and make each
upgrade an explicit, bisectable diff. `pnpm-workspace.yaml` enforces both rules on `pnpm add`
(`savePrefix: ""`, `catalogMode: manual`), and `minimumReleaseAge` refuses releases younger than a
day. Tools that write `package.json` themselves (`shadcn add`, `astro add`) write `^`, so `lint`
depends on `check-versions` (`scripts/check-exact-versions.mjs`), which fails on any range.

When a tool does not yet support a dependency's newest major, pin the latest version it does
support and say why in a comment beside the catalog entry.

## Tests

Vitest in `@workspace/api-client` and `@workspace/purchase`; Pest in `apps/api-v2`.
`@workspace/openapi-v2` has none: it is YAML, and `redocly lint` is what checks it.
`apps/www-uk` and `@workspace/ui` have none yet, so they have no `test` script; each gains both with
its first test.

- **TypeScript.** A test sits beside the module it covers, as `<module>.test.ts` — no `__tests__/`
  or `tests/` directory. `describe`/`it`/`expect` are imported from `vitest` rather than made
  global. Components are tested through the accessibility tree: `getByRole` over `getByTestId`.
- **PHP.** Pest under `tests/Feature/` and `tests/Unit/`, Laravel's own layout. The
  beside-the-module rule does not reach here.
- Vitest does not type-check. `check-types` covers test files too, because they are inside each
  package's `tsconfig.json` `include`, so the two tasks are complementary rather than redundant.

## Commits are gated by a pre-commit hook

`husky` runs `lint-staged` on every commit, configured in `.lintstagedrc.mjs`.

The second half runs whole-graph, not scoped to staged paths: `redocly lint` takes the
description's entrypoint, and type errors and test breakage are cross-file, so scoping to staged
files would miss failures caused elsewhere. Affordable because turbo restores unaffected packages
from cache.

A commit whose lint, type-check or tests fail is refused; prettier's fixes are re-staged.
`git commit --no-verify` skips the hook — for work-in-progress branch commits, not a red `main`.
