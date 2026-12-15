import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = dirname(fileURLToPath(import.meta.url))

// One HTML entry per page. Each page is prerendered to static HTML after the build (scripts/prerender.mjs).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        services: resolve(root, 'services/index.html'),
        projects: resolve(root, 'projects/index.html'),
        knowwhere: resolve(root, 'projects/knowwhere/index.html'),
        bcScrapCars: resolve(root, 'projects/bc-scrap-cars/index.html'),
        sbTraworld: resolve(root, 'projects/sb-traworld/index.html'),
        giftKing: resolve(root, 'projects/gift-king/index.html'),
        propertyMovers: resolve(root, 'projects/property-movers/index.html'),
        contact: resolve(root, 'contact/index.html'),
        hireLaravel: resolve(root, 'hire-laravel-developer-canada/index.html'),
        hireFlutter: resolve(root, 'hire-flutter-developer-canada/index.html'),
        hireShopify: resolve(root, 'hire-shopify-developer-canada/index.html'),
        hireWordPress: resolve(root, 'hire-wordpress-developer-canada/index.html'),
        hireAI: resolve(root, 'hire-ai-developer-canada/index.html'),
        hireFullStack: resolve(root, 'hire-full-stack-developer-canada/index.html'),
        privacy: resolve(root, 'privacy/index.html'),
        freeWebsite: resolve(root, 'free-website/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
})
