// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.endsWith("/purchase") }),
  ],

  site: "https://www.mathsonline.co",

  server: { port: 3002 },

  // As WordPress did: /about, with /about/ 301ing to it. Pages build as about.html so a static
  // host serves /about without redirecting it to /about/.
  trailingSlash: "never",
  build: { format: "file" },

  redirects: {
    "/primary-school": "/elementary-school",
    "/secondary-school": "/high-school",
    "/faq": "/faqs",
    "/termsconditions": "/terms-and-conditions",
    "/privacypolicy": "/privacy-policy",
  },

  env: {
    schema: {
      API_URL: envField.string({
        context: "client",
        access: "public",
        url: true,
      }),
      MATHSONLINE_AU_URL: envField.string({
        context: "client",
        access: "public",
        url: true,
        default: "https://www.mathsonline.com.au",
      }),
      RECAPTCHA_SITE_KEY: envField.string({
        context: "client",
        access: "public",
        optional: true,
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
