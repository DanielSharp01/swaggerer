import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import swaggererJson from "./swaggerer";

export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
  plugins: [
    react(),
    {
      name: "inject-window-var",
      transformIndexHtml(html) {
        return html.replace(
          "</head>",
          `<script>
             window.__SWAGGERER_DATA__ = ${JSON.stringify(swaggererJson)};
           </script></head>`,
        );
      },
    },
  ],
  root: "src/ui",
  base: "./", // Use relative paths
  build: {
    outDir: "../../ui-dist",
  },
});
