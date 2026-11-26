import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { scienceEntries } from '@/content/science'
import { useFlavor } from '@/features/flavor'
import { usePointerParallax, useScrollReveal } from '@/features/motion'
import { useDictionary } from '@/i18n'
import { cn } from '@/lib/cn'
import { assetUrl } from '@/lib/assetUrl'
import { CaffeineIcon, TaurineIcon, VitaminsIcon } from './icons'
import styles from './ScienceSection.module.css'

const icons = {
  caffeine: CaffeineIcon,
  taurine: TaurineIcon,
  vitamins: VitaminsIcon,
} as const

export function ScienceSection() {
  const t = useDictionary()
  const copy = t.sections.science
  const { activeFlavor } = useFlavor()
  const sectionRef = useScrollReveal<HTMLElement>()
  const canParallaxRef = usePointerParallax<HTMLDivElement>(8)

  function discoverScience() {
    document.getElementById('science-behind')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      id="science"
      className={styles.section}
      data-tone="stage"
      data-flavor={activeFlavor.id}
      aria-labelledby="science-title"
    >
      <span className={styles.atmosphere} aria-hidden="true" />

      <div className={styles.media} data-reveal>
        <div ref={canParallaxRef} className={styles.mediaInner}>
          <img
            src={assetUrl('/media/science/can-1024.webp')}
            width={1024}
            height={1536}
            alt={copy.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <span className={styles.tint} aria-hidden="true" />
      </div>

      <span className={styles.scrim} aria-hidden="true" />

      <Container className={styles.overlay}>
        <div className={styles.grid}>
          <div className={styles.copy} data-reveal>
            <span className={styles.eyebrowPill}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {copy.eyebrow}
            </span>

            <h2
              id="science-title"
              className={styles.title}
              aria-label={`${copy.titleLine1} ${copy.titleLine2}`}
            >
              <span>{copy.titleLine1}</span>
              <span>{copy.titleLine2}</span>
            </h2>

            <Text variant="bodyLarge" tone="muted" className={styles.description}>
              {copy.descriptionLine1}
              <br />
              {copy.descriptionLine2}
            </Text>

            <Button
              variant="secondary"
              className={styles.cta}
              onClick={discoverScience}
            >
              <span className={styles.ctaLabel}>
                {copy.cta}
                <ArrowIcon />
              </span>
            </Button>
          </div>

          <div className={styles.panels} data-reveal>
            {scienceEntries.map((entry) => {
              const Icon = icons[entry.id]

              return (
                <article
                  key={entry.id}
                  className={cn(
                    styles.panel,
                    entry.featured && styles.panelFeatured,
                  )}
                >
                  <span className={styles.panelIcon}>
                    <Icon />
                  </span>
                  <div className={styles.panelBody}>
                    <div className={styles.panelHead}>
                      <h3 className={styles.panelName}>{copy[entry.id]}</h3>
                      <span className={styles.panelAmount}>
                        {entry.amount ?? copy.valuePending}
                      </span>
                    </div>
                    <p className={styles.panelNote}>{copy[entry.noteKey]}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
