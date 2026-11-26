import { HomePage } from '@/pages/HomePage'
import { getDictionary, getLocaleFromPath } from '@/i18n'
import type { SeoMatch } from '@/lib/seo'
import { buildHomeMeta, getSiteUrl } from '@/lib/seo'

export function meta({
  location,
  matches,
}: {
  location: { pathname: string }
  matches: readonly SeoMatch[]
}) {
  const locale = getLocaleFromPath(location.pathname)
  const t = getDictionary(locale)

  return buildHomeMeta({
    siteUrl: getSiteUrl(matches),
    locale,
    path: location.pathname,
    title: t.meta.home.title,
    description: t.meta.home.description,
  })
}

export default function HomeRoute() {
  return <HomePage />
}
