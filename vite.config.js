import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Fail if 5173 is busy instead of silently using 5174 (which our backend CORS would block)
  server: { port: 5173, strictPort: true },
});