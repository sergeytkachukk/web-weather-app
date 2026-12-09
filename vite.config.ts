import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [react(), svgr()],
  server: { port: 3000 },
  build: {
    outDir: "build",
    rollupOptions: {
      output: {
        // Firebase is large and rarely changes: keep it in its own cacheable chunk.
        manualChunks: {
          firebase: ["firebase/app", "firebase/auth", "firebase/firestore"],
        },
      },
    },
  },
});
