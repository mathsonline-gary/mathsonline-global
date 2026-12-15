import { defineConfig } from "eslint/config";
import { baseConfig } from "@workspace/eslint-config/base";

export default defineConfig([
  baseConfig,
  {
    rules: {
      // The typescript-eslint variant, so it does not replace the base's `no-restricted-imports`.
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["next", "next/*", "astro", "astro:*"],
              message:
                "@workspace/purchase is framework-free: take what you need as a prop from the app.",
            },
          ],
        },
      ],
    },
  },
]);
