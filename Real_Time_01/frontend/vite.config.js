import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Anything the frontend calls at /api/* gets forwarded to the
    // Express backend, so you don't hit CORS issues in dev.
    proxy: {
      "/api": "http://localhost:5000",
      // WebSocket traffic needs its own proxy entry with ws: true,
      // otherwise the browser can't reach Socket.io on the backend port.
      "/socket.io": {
        target: "http://localhost:5000",
        ws: true,
      },
    },
  },
});
