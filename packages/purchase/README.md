# @workspace/purchase

The React forms of the purchase flows, which every storefront renders as islands. Today it holds the
new-order form only; each other flow's form arrives with that flow.

```astro
---
import { PurchaseForm } from "@workspace/purchase";
---

<PurchaseForm
  client:load
  pricing={pricing}
  preselectedPricingCode={planId}
  termsUrl="https://www.example.com/terms-and-conditions"
  recaptchaSiteKey={siteKey}
/>
```

`pricing` is the `/api/v2` payload as it arrives, snake_case and nested: there is no mapping layer
between the wire and it. Every other prop is the plain value a component needs: the storefront
decides where it comes from (membership, its own config), and the components fetch nothing.

## Rules

- **Markup only, for now.** No submission: that lands with the order path in the description.
- **No CSS.** The components use Tailwind token classes (`bg-primary`, …). The consuming app owns
  the token values, so each brand themes the same form, and its CSS must scan this package:
  `@source "<path to>/packages/purchase/src";`.
- **Built from `@workspace/ui`.** The shadcn primitives come from there; this package holds only
  what the flows compose from them.
- Source is the export (`src/index.ts`); there is no build step.

```bash
pnpm --filter @workspace/purchase test
```
