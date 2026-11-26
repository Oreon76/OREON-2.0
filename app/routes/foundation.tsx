import { FoundationPage } from '@/pages/FoundationPage'
import { getDictionary, getLocaleFromPath } from '@/i18n'
import type { SeoMatch } from '@/lib/seo'
import { buildFoundationMeta, getSiteUrl } from '@/lib/seo'

export function meta({
  location,
  matches,
}: {
  location: { pathname: string }
  matches: readonly SeoMatch[]
}) {
  const locale = getLocaleFromPath(location.pathname)
  const t = getDictionary(locale)

  return buildFoundationMeta({
    siteUrl: getSiteUrl(matches),
    locale,
    path: location.pathname,
    title: t.meta.foundation.title,
    description: t.meta.foundation.description,
  })
}

export default function FoundationRoute() {
  return <FoundationPage />
}
