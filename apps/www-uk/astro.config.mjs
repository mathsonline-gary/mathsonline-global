// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

const DEV_ASSETS_URL =
  "https://maths-dev.s3.ap-southeast-2.amazonaws.com/assets/marketing";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // 3000 + MOL_UK's brand id (2), so storefronts run side by side (see "Storefronts" in
  // .claude/CLAUDE.md). `astro dev`, `astro preview` and the built server without PORT use it.
  server: { port: 3002 },

  adapter: node({
    mode: "standalone",
  }),

  env: {
    schema: {
      // The /api/v2 root, read at runtime so one build serves every environment.
      API_URL: envField.string({
        context: "server",
        access: "secret",
        url: true,
      }),
      // Inlined at build time (client context) so prerendered pages never load the server secrets.
      PUBLIC_ASSETS_URL: envField.string({
        context: "client",
        access: "public",
        url: true,
        default: DEV_ASSETS_URL,
      }),
      MATHSONLINE_AU_URL: envField.string({
        context: "client",
        access: "public",
        url: true,
        default: "https://www.mathsonline.com.au",
      }),
    },
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Caveat Brush",
      cssVariable: "--font-caveat-brush",
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
