import {
  cpSync,
  existsSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'

/**
 * GitHub Pages serves static files only, so the dynamic `/sitemap.xml` and
 * `/robots.txt` routes cannot run there. This postbuild step writes them next
 * to the prerendered HTML, using the same deploy base path.
 *
 * React Router writes prerendered pages under the basename directory
 * (`build/client/OREON-2.0/...`). GitHub Pages already mounts the artifact at
 * that path, so those files are flattened back to the artifact root.
 */

const fallbackRepo = 'Oreon76/OREON-2.0'
const repo = process.env.GITHUB_REPOSITORY || fallbackRepo
const [owner, name] = repo.split('/')
const fallbackSite = `https://${owner.toLowerCase()}.github.io/${name}`

const siteUrl = (process.env.VITE_SITE_URL || fallbackSite).replace(/\/+$/, '')
const outDir = join(process.cwd(), 'build', 'client')

if (!existsSync(outDir)) {
  console.log('[seo] no build/client directory, skipping static SEO files')
  process.exit(0)
}

const rawBase = (process.env.VITE_BASE_PATH || '/').trim()
const basePath = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`
const nestedDir =
  basePath === '/'
    ? null
    : join(outDir, basePath.replace(/^\/+|\/+$/g, ''))

if (nestedDir && existsSync(nestedDir)) {
  for (const entry of readdirSync(nestedDir)) {
    cpSync(join(nestedDir, entry), join(outDir, entry), { recursive: true })
  }
  rmSync(nestedDir, { recursive: true, force: true })
}

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

const lastmod = new Date().toISOString().slice(0, 10)

const homeRu = `${siteUrl}/`
const homeEn = `${siteUrl}/en`
const foundationRu = `${siteUrl}/foundation`
const foundationEn = `${siteUrl}/en/foundation`

const alternates = (ru, en) =>
  [
    `    <xhtml:link rel="alternate" hreflang="ru" href="${escapeXml(ru)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(ru)}"/>`,
  ].join('\n')

const entry = (loc, priority, ruAlternate, enAlternate) =>
  [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    `    <priority>${priority}</priority>`,
    alternates(ruAlternate, enAlternate),
    '  </url>',
  ].join('\n')

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  entry(homeRu, '1.0', homeRu, homeEn),
  entry(homeEn, '0.9', homeRu, homeEn),
  entry(foundationRu, '0.6', foundationRu, foundationEn),
  entry(foundationEn, '0.5', foundationRu, foundationEn),
  '</urlset>',
  '',
].join('\n')

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  '# Russian is the primary locale; /ru is only a redirect alias.',
  `Disallow: ${basePath === '/' ? '/ru' : `${basePath}ru`}`,
  '',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n')

writeFileSync(join(outDir, 'sitemap.xml'), sitemap)
writeFileSync(join(outDir, 'robots.txt'), robots)
writeFileSync(join(outDir, '.nojekyll'), '')

console.log(`[seo] wrote build/client/sitemap.xml and robots.txt for ${siteUrl}`)
