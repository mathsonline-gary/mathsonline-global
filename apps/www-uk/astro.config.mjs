// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // Instead of Astro's default 4321. `astro dev` and `astro preview` use it, and so does the
  // built server when PORT is not set.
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
