import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const REPO_BASE = '/italstina-do-kapsy/';

export default defineConfig(({ command }) => {
  const base = command === 'build' ? REPO_BASE : '/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'pwa-192x192.png', 'pwa-512x512.png', 'apple-touch-icon.png'],
        manifest: {
          name: 'Italština do kapsy: Restaurace, Hory & Auto',
          short_name: 'Italština',
          description:
            '100% offline kapesní průvodce a rychlokurz italštiny pro cestu autem do italských hor, restaurací a kaváren.',
          theme_color: '#0f766e',
          background_color: '#f7f8fa',
          display: 'standalone',
          orientation: 'portrait',
          lang: 'cs',
          id: base,
          start_url: base,
          scope: base,
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,mp3}'],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
        },
      }),
    ],
  };
});
