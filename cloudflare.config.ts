import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "white2",
    compatibilityDate: "2026-09-15",
    compatibilityFlags: ["global_fetch_strictly_public"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    workersDev: false,
    previewUrls: true,
    assets: {
      notFoundHandling: "404-page",
    },
    domains: [
      {
        hostname: "white2.ccepr.dev",
        production: true,
        previews: true,
      },
    ],
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
