// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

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
