// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

const DEV_ASSETS_URL =
  "https://maths-dev.s3.ap-southeast-2.amazonaws.com/assets/marketing";

export default defineConfig({
  integrations: [react()],

  server: { port: 3002 },

  adapter: node({
    mode: "standalone",
  }),

  env: {
    schema: {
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
