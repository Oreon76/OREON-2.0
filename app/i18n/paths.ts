import type { Locale } from './types'

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ru'
}

export function stripLocale(pathname: string) {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) return pathname.slice(3) || '/'
  return pathname || '/'
}

export function localizePath(pathname: string, locale: Locale) {
  const base = pathname.startsWith('/') ? pathname : `/${pathname}`
  if (locale === 'ru') return base
  return base === '/' ? '/en' : `/en${base}`
}
