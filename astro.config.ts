import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { station } from "./src/config/station";
import { isExample } from "./src/lib/seo";

export default defineConfig({
  site: station.url,
  output: "static",
  devToolbar: { enabled: false },
  integrations: [react(), sitemap({ filter: (page) => !isExample(new URL(page).pathname) })],
  vite: {
    plugins: [tailwindcss()],
  },
});
