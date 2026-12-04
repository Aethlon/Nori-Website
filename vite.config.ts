// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import mdx from "@mdx-js/rollup";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      routes: ["/"],
      crawlLinks: true,
    },
  },
  plugins: [mdx({ providerImportSource: "@mdx-js/react" })],
  // A remote preview is often reached through a tunnel. Vite 7 rejects an
  // unknown Host header by default, which makes a working tunnel look like a
  // 403; allow the tunnel domains while keeping the default localhost guard.
  vite: {
    server: {
      host: "0.0.0.0",
      allowedHosts: [".ngrok-free.dev", ".trycloudflare.com"],
    },
  },
});
