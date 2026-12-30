import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://blog.ttcstudio.com.br",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
