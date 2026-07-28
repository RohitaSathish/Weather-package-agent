// ── How to Run ────────────────────────────────────────────────────────────────
// Open a PowerShell terminal in:  d:\weather & packing\frontend
//
//   npm run dev
//
// App → http://localhost:5173
// API proxy forwards /weather-packing → http://localhost:8000

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    browser: "chrome",
    proxy: {
      "/weather-packing": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
