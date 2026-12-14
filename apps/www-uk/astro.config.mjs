// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

// shortcut: the dev bucket refuses anonymous reads today, so its images do not load; set
// PUBLIC_ASSETS_URL to a public bucket or CDN before launch.
const DEV_ASSETS_URL =
  "https://maths-dev.s3.ap-southeast-2.amazonaws.com/assets/marketing";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // purchase runs on 3000; each app keeps its own port so they can run side by side.
  server: { port: 3002 },

  adapter: node({
    mode: "standalone",
  }),

  env: {
    schema: {
      // Where the brand's marketing images live, without a trailing slash.
      PUBLIC_ASSETS_URL: envField.string({
        context: "server",
        access: "public",
        url: true,
        default: DEV_ASSETS_URL,
      }),
      // The learning platform's origin, for the login links.
      MATHSONLINE_AU_URL: envField.string({
        context: "server",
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
