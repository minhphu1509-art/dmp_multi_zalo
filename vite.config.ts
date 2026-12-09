import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: { port: 1420, strictPort: true },
  build: {
    target: "es2021", outDir: "dist", sourcemap: false,
    minify: "esbuild", cssMinify: true, chunkSizeWarningLimit: 250,
    rollupOptions: { output: { manualChunks: { react: ["react", "react-dom"] } } },
  },
});
