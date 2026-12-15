// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [react()],

  site: "https://www.mathsonline.co",

  server: { port: 3002 },

  trailingSlash: "never",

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
    {
      provider: fontProviders.google(),
      name: "Golos Text",
      cssVariable: "--font-golos-text",
      weights: [700, 800],
    },
    {
      provider: fontProviders.google(),
      name: "Open Sans",
      cssVariable: "--font-open-sans",
      weights: [400, 600, 700, 800],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
