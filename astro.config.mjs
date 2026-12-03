import { defineConfig } from "astro/config";

// Lockra lives at awstudios.dev/lockra: every page and asset is served under /lockra.
// Built into dist/lockra so Vercel (serving dist/) puts it at that path too.
export default defineConfig({
  site: "https://awstudios.dev",
  base: "/lockra",
  outDir: "./dist/lockra",
});
