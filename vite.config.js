import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  ssr: {
    // Bundle these into the prerender build so their ESM/CSS imports resolve.
    noExternal: ["lenis", "gsap", "framer-motion", "lucide-react"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("recharts") || id.includes("d3-") || id.includes("chart.js")) return "charts";
          if (id.includes("gsap") || id.includes("lenis") || id.includes("framer-motion")) return "motion";
          if (id.includes("react-dom") || id.includes("react-router") || id.includes("/react/") || id.includes("scheduler")) return "react";
        },
      },
    },
  },
});
