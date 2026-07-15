import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '/art-attack/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 5175,
    proxy: {
      '/art-attack/api': {
        target: 'http://localhost',
        changeOrigin: true,
      },
      '/art-attack/assets': {
        target: 'http://localhost',
        changeOrigin: true,
      },
    },
  },
})
