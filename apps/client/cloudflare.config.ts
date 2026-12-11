import { bindings, defineConfig } from "cf/config";

const cloudflareConfig = defineConfig({
  worker: {
    name: "jeremy-ng",
    compatibilityDate: "2026-10-13",
    compatibilityFlags: [
      "nodejs_compat",
      // For tRPC to work, the worker needs to be able to fetch from itself (the
      // server to the API route), which only works if it is treated as
      // external/public
      "global_fetch_strictly_public",
    ],
    entrypoint: "@tanstack/react-start/server-entry",
    workersDev: true,
    previewUrls: true,
    placement: {
      mode: "smart",
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      headSamplingRate: 0.25,
    },
    domains: ["jeremy.ng", "www.jeremy.ng"],
    env: {
      VITE_CF_TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAAWC3pzq-UVjnlD2"),
      VITE_GITHUB_USERNAME: bindings.text("jeremy-code"),
      VITE_NPM_REGISTRY_USERNAME: bindings.text("jeremynguyen"),
      VITE_BASE_URL: bindings.text("https://jeremy.ng"),
      CF_TURNSTILE_SECRET_KEY: bindings.secret(),
      MAILGUN_API_KEY: bindings.secret(),
      MAILGUN_DOMAIN: bindings.secret(),
      GITHUB_TOKEN: bindings.secret(),
    },
  },
});

export default cloudflareConfig;
