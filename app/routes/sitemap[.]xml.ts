import type { LoaderFunctionArgs } from 'react-router'
import { getBasePath, getConfiguredSiteUrl } from '@/lib/seo'

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export function loader({ request }: LoaderFunctionArgs) {
  const siteUrl = (
    getConfiguredSiteUrl() ?? `${new URL(request.url).origin}${getBasePath()}`
  ).replace(/\/+$/, '')
  const lastmod = new Date().toISOString().slice(0, 10)

  const homeRu = `${siteUrl}/`
  const homeEn = `${siteUrl}/en`
  const foundationRu = `${siteUrl}/foundation`
  const foundationEn = `${siteUrl}/en/foundation`

  const alternates = (ru: string, en: string) => [
    `    <xhtml:link rel="alternate" hreflang="ru" href="${escapeXml(ru)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(ru)}"/>`,
  ].join('\n')

  const entry = (
    loc: string,
    priority: string,
    ruAlternate: string,
    enAlternate: string,
  ) =>
    [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority}</priority>`,
      alternates(ruAlternate, enAlternate),
      '  </url>',
    ].join('\n')

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entry(homeRu, '1.0', homeRu, homeEn),
    entry(homeEn, '0.9', homeRu, homeEn),
    entry(foundationRu, '0.6', foundationRu, foundationEn),
    entry(foundationEn, '0.5', foundationRu, foundationEn),
    '</urlset>',
    '',
  ].join('\n')

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
