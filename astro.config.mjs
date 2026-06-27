import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// ponytail: hardcoded site URL. Change per-deploy (Vercel/Netlify) before build.
export default defineConfig({
  site: "https://example-export.com",
  integrations: [sitemap()],
});
