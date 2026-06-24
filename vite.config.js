import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),  
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'PWA React Irfan',
        short_name: 'PWAIrfan',
        description: 'Tugas Progressive Web App',
        theme_color: '#1976d2',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
  {
    src: '/icons/icon-react-1.png',
    sizes: '192x192',
    type: 'image/png'
  },
  {
    src: '/icons/icon-react-2.png',
    sizes: '512x512',
    type: 'image/png'
  }
]
      }
    })
  ]
})