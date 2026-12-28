import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

// Released mediQ app builds link to these old .html addresses, so keep the redirects.
const routeRules = {
  "/privacy.html": { redirect: { to: "/privacy", status: 301 } },
  "/terms.html": { redirect: { to: "/terms", status: 301 } },
};

export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 3000,
  },
  preview: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 3000,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" || isPreview
      ? [nitro({ preset: process.env.NITRO_PRESET || "node-server", routeRules })]
      : []),
    viteReact(),
  ],
}));
