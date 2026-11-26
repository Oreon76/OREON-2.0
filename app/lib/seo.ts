import type { Locale } from '@/i18n/types'

export type SeoMatch = {
  id: string
  data?: unknown
}

type MetaDescriptor = Record<string, unknown>

type PageId = 'home' | 'foundation'

/**
 * Full public site URL including the deploy base path, e.g.
 * `https://oreon76.github.io/OREON-2.0` or `https://oreon.example`.
 * Read at build time; set `VITE_SITE_URL` in the deploy workflow.
 */
const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '')

/** Vite base path: `/` or `/OREON-2.0/`. */
const basePath = import.meta.env.BASE_URL || '/'
const bareBasePath = basePath === '/' ? '' : basePath.replace(/\/$/, '')

const localOriginPattern = /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i

export function getConfiguredSiteUrl(): string | undefined {
  return configuredSiteUrl || undefined
}

export function getBasePath(): string {
  return bareBasePath
}

/**
 * Absolute site URL for canonical/OG/sitemap, including the deploy base path.
 * Prefer the build-time `VITE_SITE_URL`; otherwise use the request origin plus
 * the Vite base. Local development origins are ignored so prerendered HTML
 * never ships `localhost` URLs to search engines.
 */
export function getSiteUrl(matches?: readonly SeoMatch[]): string {
  if (configuredSiteUrl) return configuredSiteUrl

  const root = matches?.find((match) => match.id === 'root')?.data as
    | { origin?: string }
    | undefined

  const origin = root?.origin?.replace(/\/+$/, '')
  if (!origin || localOriginPattern.test(origin)) return ''

  return `${origin}${bareBasePath}`
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteUrl || bareBasePath}${path}`
}

function pagePaths(page: PageId): Record<Locale, string> {
  if (page === 'foundation') {
    return { ru: '/foundation', en: '/en/foundation' }
  }

  return { ru: '/', en: '/en' }
}

type BaseMetaInput = {
  siteUrl: string
  locale: Locale
  path: string
  page: PageId
  title: string
  description: string
}

function socialMeta({
  siteUrl,
  locale,
  path,
  title,
  description,
}: BaseMetaInput): MetaDescriptor[] {
  const canonical = absoluteUrl(siteUrl, path)
  const image = absoluteUrl(siteUrl, '/og/og-oreon.jpg')

  return [
    { title },
    { name: 'description', content: description },
    {
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1',
    },
    { tagName: 'link', rel: 'canonical', href: canonical },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'OREON' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:locale', content: locale === 'ru' ? 'ru_RU' : 'en_US' },
    {
      property: 'og:locale:alternate',
      content: locale === 'ru' ? 'en_US' : 'ru_RU',
    },
    { property: 'og:image', content: image },
    { property: 'og:image:type', content: 'image/jpeg' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content: 'OREON Citrus Strike can with lime, ice and water on black',
    },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
    {
      name: 'twitter:image:alt',
      content: 'OREON Citrus Strike can with lime, ice and water on black',
    },
  ]
}

function languageAlternates(
  siteUrl: string,
  page: PageId,
): MetaDescriptor[] {
  if (!siteUrl) return []

  const paths = pagePaths(page)

  return [
    {
      tagName: 'link',
      rel: 'alternate',
      hrefLang: 'ru',
      href: absoluteUrl(siteUrl, paths.ru),
    },
    {
      tagName: 'link',
      rel: 'alternate',
      hrefLang: 'en',
      href: absoluteUrl(siteUrl, paths.en),
    },
    {
      tagName: 'link',
      rel: 'alternate',
      hrefLang: 'x-default',
      href: absoluteUrl(siteUrl, paths.ru),
    },
  ]
}

export function buildHomeMeta(
  input: Omit<BaseMetaInput, 'page'>,
): MetaDescriptor[] {
  return [
    ...socialMeta({ ...input, page: 'home' }),
    ...languageAlternates(input.siteUrl, 'home'),
    { 'script:ld+json': buildStructuredData(input) },
  ]
}

export function buildFoundationMeta(
  input: Omit<BaseMetaInput, 'page'>,
): MetaDescriptor[] {
  return [
    ...socialMeta({ ...input, page: 'foundation' }),
    ...languageAlternates(input.siteUrl, 'foundation'),
  ]
}

export function buildNotFoundMeta(input: {
  title: string
  description: string
}): MetaDescriptor[] {
  return [
    { title: input.title },
    { name: 'description', content: input.description },
    { name: 'robots', content: 'noindex, nofollow' },
  ]
}

function buildStructuredData({
  siteUrl,
  locale,
  description,
}: Pick<BaseMetaInput, 'siteUrl' | 'locale' | 'description'>) {
  const home = absoluteUrl(siteUrl, '/')
  const organizationId = `${home}#organization`
  const websiteId = `${home}#website`
  const webpageId = `${home}#webpage`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'OREON',
        url: home,
        logo: absoluteUrl(siteUrl, '/brand/oreon-mark.svg'),
        slogan: 'A house of current.',
        description,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: home,
        name: 'OREON',
        inLanguage: locale,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: absoluteUrl(siteUrl, locale === 'en' ? '/en' : '/'),
        name:
          locale === 'en'
            ? 'OREON Energy — Five Flavors. One Current.'
            : 'OREON — энергетик с характером',
        description,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        about: { '@id': organizationId },
      },
    ],
  }
}
