import { defineConfig } from "vite";
import path from "path"

// https://vitejs.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages sirve la web en /CurriIran/; en local sigue en la raíz.
  base: command === "build" || isPreview ? "/CurriIran/" : "/",
  server: {
    host: "localhost",
    port: 5173,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
