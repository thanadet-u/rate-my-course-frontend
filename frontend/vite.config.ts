import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vuetify from "vite-plugin-vuetify";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    port: 8080,
    host: true, // Equivalent to disableHostCheck: true
    // headers: {
    //   "Access-Control-Allow-Origin": "*",
    //   "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
    //   "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization",
    // },
    cors: {
      "origin": "*",
      "methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
      "allowedHeaders": "X-Requested-With, Content-Type, Authorization"
    },
    proxy: {
      '/api': { // Redirects API calls to backend
        // target: 'https://perthssc.xyz', // for deploy
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
  },
});
