import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" and outDir "docs" so GitHub Pages can serve the build from /docs
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "docs" }
});
