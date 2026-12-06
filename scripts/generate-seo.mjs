// Generates public/sitemap.xml and public/robots.txt from the route list and the data files.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
// The site origin comes from VITE_SITE_URL (env var or .env file).
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function readEnvFile() {
  const file = resolve(root, '.env')
  if (!existsSync(file)) return {}
  return Object.fromEntries(
    readFileSync(file, 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#') && l.includes('='))
      .map((l) => {
        const i = l.indexOf('=')
        return [l.slice(0, i).trim(), l.slice(i + 1).trim()]
      }),
  )
}

const origin = (process.env.VITE_SITE_URL || readEnvFile().VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, '')

if (origin.includes('example.com')) {
  console.warn('\n[seo] VITE_SITE_URL is not set. sitemap.xml and robots.txt use https://www.example.com.\n      Set VITE_SITE_URL to your real domain before deploying.\n')
}

const slugsFrom = (file) => [...readFileSync(resolve(root, file), 'utf8').matchAll(/^\s{4}slug: '([a-z0-9-]+)'/gm)].map((m) => m[1])

const routes = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.9' },
  ...slugsFrom('src/data/services.ts').map((s) => ({ path: `/services/${s}`, priority: '0.8' })),
  { path: '/projects', priority: '0.9' },
  ...slugsFrom('src/data/projects.ts').map((s) => ({ path: `/projects/${s}`, priority: '0.7' })),
  { path: '/about', priority: '0.8' },
  { path: '/contact', priority: '0.9' },
  { path: '/privacy-policy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
]

const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url>\n    <loc>${origin}${r.path === '/' ? '' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`
writeFileSync(resolve(root, 'public/sitemap.xml'), xml)
writeFileSync(resolve(root, 'public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`[seo] wrote sitemap.xml (${routes.length} URLs) and robots.txt for ${origin}`)
