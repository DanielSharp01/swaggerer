import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import swaggererJson from "./swaggerer";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "inject-window-var",
      transformIndexHtml(html) {
        return html.replace(
          "</head>",
          `<script>
             window.__SWAGGERER_DATA__ = ${JSON.stringify(swaggererJson)};
           </script></head>`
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
