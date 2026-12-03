import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "liso-website",
    compatibilityDate: "2026-12-02",
    assets: {
      notFoundHandling: "404-page",
    },
    domains: ["lisovault.com", "www.lisovault.com"],
  },
});
