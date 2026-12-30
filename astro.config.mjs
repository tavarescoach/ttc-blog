import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import rehypeCtaTTC from "./src/lib/cta-plugin.mjs";

export default defineConfig({
  site: "https://blog.ttcstudio.com.br",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [rehypeCtaTTC],
  },
  vite: {
    ssr: { external: ["@resvg/resvg-js"] },
    optimizeDeps: { exclude: ["@resvg/resvg-js"] },
  },
});
