import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL?.trim()
  let canonical: string | undefined
  if (siteUrl) {
    const url = new URL(siteUrl)
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
      throw new Error('VITE_SITE_URL deve ser uma URL HTTP(S) pública sem credenciais, consulta ou fragmento.')
    }
    canonical = url.href.endsWith('/') ? url.href : `${url.href}/`
  }
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'site-metadata',
        transformIndexHtml(html) {
          if (!canonical) return html
          const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
          return html.replace('</head>', `  <link rel="canonical" href="${escape(canonical)}" />\n    <meta property="og:url" content="${escape(canonical)}" />\n    <meta property="og:image" content="${escape(new URL('images/condensadoras.jpg', canonical).href)}" />\n  </head>`)
        },
        generateBundle() {
          const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')
          this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${canonical ? `Sitemap: ${canonical}sitemap.xml\n` : ''}` })
          if (canonical) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeXml(canonical)}</loc></url></urlset>\n` })
        },
      },
    ],
  }
})
