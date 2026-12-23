import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { viteSpotifyPlugin } from './scripts/vite-spotify-plugin'

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  server: {
    port: 5173,
    host: true,
  },
  plugins: [
    tailwindcss(),
    react(),
    ViteImageOptimizer({
      exclude: /package_cards|sticky_action_bar|checkout_summary|mobile_|\/safety-|\\safety-|^safety-|incident_report_pathway1|missing_person_pathway2/,
    }),
    viteSpotifyPlugin(),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion'],
          lenis: ['@studio-freight/lenis'],
          matter: ['matter-js']
        }
      }
    }
  }
})
