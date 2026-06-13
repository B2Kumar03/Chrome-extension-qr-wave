import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  // Relative paths so Chrome extension can load JS/CSS from dist/
  base: './',
  // Serve popup.html as the root page during dev
  root: '.',
  publicDir: 'public',
  server: {
    port: 3000,
    open: '/popup.html',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'popup.html'),
      },
    },
    cssCodeSplit: false,
  },
})
