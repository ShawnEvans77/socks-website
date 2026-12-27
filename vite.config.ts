import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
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

/** Replace exactly one piece of the page, and stop the build if index.html no longer has it. */
function swap(html: string, find: RegExp, put: string) {
  if (!find.test(html)) throw new Error(`index.html has nothing matching ${find}`)
  return html.replace(find, put)
}

/** The same app under two more names, each telling search engines the right thing about its own address.
    Vercel serves 404.html, with a real 404 status, for any address that isn't a page. */
const pages: Plugin = {
  name: 'pages',
  apply: 'build',
  writeBundle({ dir }) {
    const home = readFileSync(join(dir!, 'index.html'), 'utf8')
    const link = /<link rel="canonical" href="[^"]*" \/>/
    const address = /<meta property="og:url" content="[^"]*" \/>/
    const title = /<title>[^<]*<\/title>/

    let download = swap(home, link, `<link rel="canonical" href="${siteUrl()}/download" />`)
    download = swap(download, address, `<meta property="og:url" content="${siteUrl()}/download" />`)
    download = swap(download, title, '<title>Download Socks</title>')
    writeFileSync(join(dir!, 'download.html'), download)

    let missing = swap(home, link, '<meta name="robots" content="noindex" />')
    missing = swap(missing, address, '')
    missing = swap(missing, title, '<title>Page not found | Socks</title>')
    writeFileSync(join(dir!, '404.html'), missing)
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), site, pages],
})
