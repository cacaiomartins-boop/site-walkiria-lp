import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 8115, host: true },
  preview: { port: 8115, host: true },
  ssr: { noExternal: ["gsap", "@gsap/react", "lenis"] },
});
