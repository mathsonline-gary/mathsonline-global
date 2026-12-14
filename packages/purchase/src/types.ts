import type { components } from "@workspace/api-client";

/** The wire shapes, as `/api/v2` sends them: no app-side mapping, so a rename in the description is a compile error here. */
export type Brand = components["schemas"]["Brand"];
export type Pricing = components["schemas"]["Pricing"];
export type PricingTable = components["schemas"]["PricingTable"];
