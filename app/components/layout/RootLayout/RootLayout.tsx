import { Outlet, useLocation } from 'react-router'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageTransition } from '@/features/motion'
import { FlavorProvider, useFlavor } from '@/features/flavor'
import { useDictionary } from '@/i18n'
import styles from './RootLayout.module.css'

export function RootLayout() {
  return (
    <FlavorProvider>
      <RootLayoutFrame />
    </FlavorProvider>
  )
}

function RootLayoutFrame() {
  const t = useDictionary()
  const { activeFlavor } = useFlavor()
  const { pathname } = useLocation()
  const isHome = pathname === '/' || pathname === '/en'

  return (
    <div
      className={styles.root}
      data-tone="stage"
      data-flavor={isHome ? activeFlavor.id : undefined}
    >
      <a className={styles.skip} href="#main">
        {t.skipToContent}
      </a>
      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      {isHome && <SiteFooter />}
      <PageTransition />
    </div>
  )
}
