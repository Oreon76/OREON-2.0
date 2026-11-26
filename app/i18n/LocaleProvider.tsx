import { createContext, useContext, type ReactNode } from 'react'
import { getDictionary } from './dictionaries'
import type { Locale } from './types'

const LocaleContext = createContext<Locale>('ru')

type LocaleProviderProps = {
  locale: Locale
  children: ReactNode
}

export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}

export function useDictionary() {
  return getDictionary(useLocale())
}
