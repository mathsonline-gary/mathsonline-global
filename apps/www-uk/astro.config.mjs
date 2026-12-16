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

  // The WordPress slugs this app renamed; the header and footer link to the new routes.
  redirects: {
    "/primary-school": "/primary",
    "/secondary-school": "/secondary",
    "/faq": "/faqs",
    "/termsconditions": "/terms-and-conditions",
    "/privacypolicy": "/privacy-policy",
  },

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
      name: "Open Sans",
      cssVariable: "--font-open-sans",
      weights: [400, 600, 700, 800],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
