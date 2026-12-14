# @workspace/ui

The shadcn primitives (`base-nova` style, Base UI, lucide icons) and the base styles every front end
shares, laid out as in shadcn's [monorepo docs](https://ui.shadcn.com/docs/monorepo).

```tsx
import { Button } from "@workspace/ui/components/button";
import { cn } from "cn";
```

```css
/* the app's stylesheet */
@import "@workspace/ui/globals.css";
```

Add a component from an app, not from here: `cd apps/www-uk && pnpm dlx shadcn@latest add <component>`.
The CLI writes it to `src/components/` and its CSS variables to `src/styles/globals.css`.

`cn` is imported from shadcn's `cn` package, as everything the CLI generates does, in this package
and in an app. The CLI adds that dependency to this package only, so an app that uses `cn` declares
`"cn": "catalog:"` itself; pnpm does not let it borrow this package's. `lib/utils.ts` stays because
`components.json` names it.

## Rules

- **Primitives only.** What registry components install. What an app composes from them (a
  header, a pricing table) stays in that app, or in `@workspace/purchase` for the flow forms.
- **No brand.** `globals.css` holds Tailwind, shadcn's neutral tokens and scans only this package.
  Each app's stylesheet imports it and overrides the tokens with its brand's colours, radius and
  fonts, and scans itself.
- **Brands differ through tokens, never through props.** No brand-conditional prop or variant here.
  A brand whose component needs a different structure, not just different tokens, keeps its own copy
  in its app and leaves this one alone.
- **The CLI's output stays as generated** (prettier aside), so a later `shadcn add --overwrite` is a
  clean diff.
- Source is the export; there is no build step.
