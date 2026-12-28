import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BASE_URL } from './src/assets'
import { site } from './src/data.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this project site from /Portfolio/.
  base: BASE_URL,
  // allow the sandbox preview host (and localhost) to reach the dev/preview server
  server: { allowedHosts: [".e2b.app"] },
  preview: { allowedHosts: [".e2b.app"] },
  plugins: [
    react(),
    {
      // fills the %SITE_*% placeholders in index.html from src/data.ts
      name: 'site-meta',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%SITE_TITLE%', esc(site.title))
          .replaceAll('%SITE_DESCRIPTION%', esc(site.description))
          .replaceAll('%SITE_URL%', esc(site.url.replace(/\/+$/, ''))),
    },
  ],
})
