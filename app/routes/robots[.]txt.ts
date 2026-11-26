import type { LoaderFunctionArgs } from 'react-router'
import { getBasePath, getConfiguredSiteUrl } from '@/lib/seo'

export function loader({ request }: LoaderFunctionArgs) {
  const siteUrl = (
    getConfiguredSiteUrl() ?? `${new URL(request.url).origin}${getBasePath()}`
  ).replace(/\/+$/, '')

  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Russian is the primary locale; /ru is only a redirect alias.',
    `Disallow: ${getBasePath()}/ru`,
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
