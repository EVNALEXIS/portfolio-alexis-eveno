import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  // One HTML file per page: served as-is by Vercel, no client router needed
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        photographer: path.resolve(__dirname, 'projects/photographer-website/index.html'),
      },
    },
  },
})
