# @workspace/purchase

The React forms of the purchase flows, which every storefront renders as islands. Today it holds the
new-order form only; each other flow's form arrives with that flow.

```astro
---
import { PurchaseForm } from "@workspace/purchase";
---

<PurchaseForm client:load brand={brand} pricing={pricing} preselectedPricingCode={planId} />
```

`brand` and `pricing` are the `/api/v2` payloads as they arrive, snake_case and nested: there is no
mapping layer between the wire and these props.

## Rules

- **Framework-free.** No `next/*` and no `astro:*`: the app passes everything in as props.
- **Markup only, for now.** No submission: that lands with the order path in the description.
- **No CSS.** The components use Tailwind token classes (`bg-primary`, …). The consuming app owns
  the token values, so each brand themes the same form, and its CSS must scan this package:
  `@source "<path to>/packages/purchase/src";`.
- **`src/ui/` is internal.** The shadcn pieces the forms are built from are not exported. This is
  not a design system; a storefront that wants a button keeps its own.
- Source is the export (`src/index.ts`); there is no build step.

```bash
pnpm --filter @workspace/purchase test
```
