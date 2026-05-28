import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        ognjen: "pages/ognjen.html",
        caner: "pages/caner.html",
        paraskewas: "pages/paraskewas.html",
        paraskewas_analytics: "pages/paraskewas-analytics.html",
        michail: "pages/michail.html",
      },
    },
  },
});
