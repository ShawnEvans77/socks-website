import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Link previews need full addresses. SITE_URL wins, then the Vercel production domain, then the default. */
function siteUrl() {
  const set = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  return (set || 'https://socks-download.vercel.app').replace(/\/$/, '')
}

const site: Plugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl()),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), site],
})
