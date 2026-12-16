import type { components } from "@workspace/api-client";

// The brand's settings, copied from membership's GET /brands/{brandCode}: they rarely change, so
// pages read them here instead of fetching. Keep them in step with membership's brands table.
export const BRAND_CODE = "MOL_UK" satisfies components["schemas"]["BrandCode"];
export const CURRENCY = "GBP";
export const INFO_EMAIL = "info@mathsonline.co";
export const FEEDBACK_EMAIL = "feedback@mathsonline.co";
export const SUPPORT_PHONE = "0808-531-0526";
export const SOCIAL_FACEBOOK = "https://www.facebook.com/MathOnlineOffical/";
export const SOCIAL_INSTAGRAM = "https://www.instagram.com/MathOnlineOffical/";
