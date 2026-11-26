import { Link, useLocation } from 'react-router'
import { useDictionary, useLocale, localizePath, stripLocale } from '@/i18n'
import { cn } from '@/lib/cn'
import styles from './LanguageSwitch.module.css'

export function LanguageSwitch() {
  const locale = useLocale()
  const t = useDictionary()
  const { pathname, search, hash } = useLocation()
  const base = stripLocale(pathname)
  const suffix = `${search}${hash}`
  const ruPath = `${localizePath(base, 'ru')}${suffix}`
  const enPath = `${localizePath(base, 'en')}${suffix}`

  return (
    <div className={styles.switch} role="group" aria-label={t.nav.language}>
      <Link
        to={ruPath}
        className={cn(styles.link, locale === 'ru' && styles.active)}
        aria-current={locale === 'ru' ? 'true' : undefined}
      >
        RU
      </Link>
      <span className={styles.slash} aria-hidden="true">
        /
      </span>
      <Link
        to={enPath}
        className={cn(styles.link, locale === 'en' && styles.active)}
        aria-current={locale === 'en' ? 'true' : undefined}
      >
        EN
      </Link>
    </div>
  )
}
