import type { components } from "@workspace/api-client";

/** The brand this storefront sells for. Sent on every request to membership v2 (storefront rule 3). */
export const BRAND_CODE = "MOL_UK" satisfies components["schemas"]["BrandCode"];
