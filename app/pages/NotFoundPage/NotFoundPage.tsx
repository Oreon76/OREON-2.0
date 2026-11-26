import { LanguageSwitch } from '@/components/patterns/LanguageSwitch'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { ButtonLink } from '@/components/primitives/Button/ButtonLink'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { Wordmark } from '@/components/primitives/Wordmark'
import { localizePath, useDictionary, useLocale } from '@/i18n'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const locale = useLocale()
  const t = useDictionary()

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.masthead}>
          <Wordmark />
          <div className={styles.mastheadRight}>
            <Text variant="meta" tone="faint">
              404
            </Text>
            <LanguageSwitch />
          </div>
        </div>

        <div className={styles.body}>
          <Text variant="meta" tone="muted">
            {t.notFound.kicker}
          </Text>
          <Text as="h1" variant="display2" className={styles.title}>
            {t.notFound.title}
          </Text>
          <Text variant="body" tone="muted" className={styles.copy}>
            {t.notFound.copy}
          </Text>
          <ButtonLink to={localizePath('/', locale)} variant="primary">
            <span className={styles.ctaLabel}>
              {t.notFound.returnHome}
              <ArrowIcon />
            </span>
          </ButtonLink>
        </div>

        <footer className={styles.footer}>
          <Text variant="meta" tone="faint">
            OREON 2.0 / The Ore Index
          </Text>
          <Text variant="meta" tone="faint">
            2026
          </Text>
        </footer>
      </Container>
    </div>
  )
}
