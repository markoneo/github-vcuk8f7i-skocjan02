import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  root: "./client",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
      "@shared": path.resolve(__dirname, "./shared"),
      "@assets": path.resolve(__dirname, "./attached_assets"),
    },
  },
  define: {
    'import.meta.env.VITE_EMAILJS_PUBLIC_KEY': JSON.stringify('8U8OWM9sgXnf_lqCY')
  },
  server: {
    port: 5173,
    host: "0.0.0.0",
  },
});