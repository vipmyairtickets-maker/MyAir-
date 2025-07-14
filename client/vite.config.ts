// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    allowedHosts: [".ngrok-free.app"],
    proxy: {
      // всё, что начинается с /api, будет уходить на твой бэкенд
      '/api': {
        target: 'http://localhost:3000',  // порт, где слушает Express
        changeOrigin: true,
        secure: false,                    // если юзаешь самоподписанный SSL
        // rewrite не обязателен, здесь просто оставляем путь без изменений
        // rewrite: path => path.replace(/^\/api/, '/api')
      }
    }
  },
});
