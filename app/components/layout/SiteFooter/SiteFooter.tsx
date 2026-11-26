import { Link } from 'react-router'
import { LanguageSwitch } from '@/components/patterns/LanguageSwitch'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { useFlavor } from '@/features/flavor'
import { useScrollReveal } from '@/features/motion'
import { localizePath, useDictionary, useLocale } from '@/i18n'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  const locale = useLocale()
  const t = useDictionary()
  const copy = t.sections.footer
  const { activeFlavor } = useFlavor()
  const footerRef = useScrollReveal<HTMLElement>()

  function scrollToFlavors() {
    document.getElementById('flavors')?.scrollIntoView({ block: 'start' })
  }

  return (
    <footer
      ref={footerRef}
      id="footer"
      className={styles.footer}
      data-tone="stage"
      data-flavor={activeFlavor.id}
    >
      <Container>
        <div className={styles.top} data-reveal>
          <Text variant="meta" tone="faint">
            OREON / THE ORE INDEX
          </Text>
          <Text variant="meta" tone="faint">
            2026
          </Text>
        </div>

        <div className={styles.masthead} data-reveal>
          <span className={styles.mark}>OREON</span>
          <Text variant="bodyLarge" tone="muted" className={styles.tagline}>
            {copy.tagline}
          </Text>
        </div>

        <div className={styles.grid} data-reveal>
          <div className={styles.column}>
            <Text variant="eyebrow" tone="faint">
              {copy.explore}
            </Text>
            <a className={styles.link} href="#flavors">
              {t.nav.flavors}
            </a>
          </div>

          <div className={styles.column}>
            <Text variant="eyebrow" tone="faint">
              {copy.house}
            </Text>
            <Link className={styles.link} to={localizePath('/foundation', locale)}>
              {t.nav.foundation}
            </Link>
          </div>

          <div className={styles.column}>
            <Text variant="eyebrow" tone="faint">
              {copy.order}
            </Text>
            <Button
              variant="secondary"
              size="sm"
              onClick={scrollToFlavors}
              className={styles.buy}
            >
              <span className={styles.buyLabel}>
                {t.nav.buy}
                <ArrowIcon />
              </span>
            </Button>
            <LanguageSwitch />
          </div>
        </div>

        <div className={styles.bottom}>
          <Text variant="meta" tone="faint">
            {copy.legal}
          </Text>
          <Text variant="meta" tone="faint">
            {copy.rights}
          </Text>
          <a className={styles.link} href="#main">
            {copy.backToTop} ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
