import { en } from './en'
import { ru } from './ru'
import type { Dictionary, Locale } from './types'

export const dictionaries: Record<Locale, Dictionary> = { en, ru }

export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}
