import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(() => ({
  plugins: [react()],
  base: "./",
  cacheDir: ".vite-cache",
  server: {
    fs: {
      strict: true,
      allow: [process.cwd()],
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        pipeline: "pipeline.html",
      },
    },
  },
  optimizeDeps: {
    entries: ["./src/main.jsx", "./src/pipeline/main.jsx"],
  },
}));
