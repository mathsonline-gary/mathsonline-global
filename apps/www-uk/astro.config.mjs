// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // 3000 + MOL_UK's brand id (2), so storefronts run side by side (see "Storefronts" in
  // .claude/CLAUDE.md). `astro dev`, `astro preview` and the built server without PORT use it.
  server: { port: 3002 },

  env: {
    schema: {
      // The /api/v2 root, read at runtime so one build serves every environment.
      API_URL: envField.string({
        context: "server",
        access: "secret",
        url: true,
      }),
    },
  },

  adapter: node({
    mode: "standalone",
  }),

  vite: {
    plugins: [tailwindcss()],
  },
});
