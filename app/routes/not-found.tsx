import { data } from 'react-router'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { getDictionary, getLocaleFromPath } from '@/i18n'
import { buildNotFoundMeta } from '@/lib/seo'

export function loader() {
  return data(null, { status: 404 })
}

export function meta({ location }: { location: { pathname: string } }) {
  const locale = getLocaleFromPath(location.pathname)
  const t = getDictionary(locale)

  return buildNotFoundMeta({
    title: t.meta.notFound.title,
    description: t.meta.notFound.description,
  })
}

export default function NotFoundRoute() {
  return <NotFoundPage />
}
