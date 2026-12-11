import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // React transforma JSX y Tailwind genera las utilidades que aparecen en los componentes.
  plugins: [react(), tailwindcss()],
});