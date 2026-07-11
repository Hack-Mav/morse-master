import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['screenshots/*.png'],
      manifest: {
        id: 'morse-master',
        name: 'MorseMaster',
        short_name: 'Morse',
        description: 'Learn Morse code through interactive lessons and practice',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        display_override: ['window-controls-overlay', 'standalone'],
        background_color: '#1E1E1E',
        theme_color: '#007ACC',
        icons: [
          {
            src: 'icon.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ],
        protocol_handlers: [
          {
            protocol: 'web+morsemaster',
            url: '/decoder?input=%s'
          }
        ],
        screenshots: [
          {
            src: 'screenshots/desktop.png',
            sizes: '1219x763',
            type: 'image/png',
            form_factor: 'wide',
            label: 'MorseMaster desktop'
          },
          {
            src: 'screenshots/mobile.png',
            sizes: '400x845',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'MorseMaster mobile'
          }
        ]
      },
      pwaAssets: {
        image: 'public/icon.svg',
        injectThemeColor: false,
        overrideManifestIcons: true
      },
      devOptions: {
        enabled: true
      },
      workbox: {
        navigateFallback: 'index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}']
      }
    })
  ],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    globals: false,
  },
})
