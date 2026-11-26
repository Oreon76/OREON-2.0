import { useState } from 'react'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { useFlavor } from '@/features/flavor'
import { useScrollReveal } from '@/features/motion'
import { useDictionary } from '@/i18n'
import { cn } from '@/lib/cn'
import { assetUrl } from '@/lib/assetUrl'
import {
  ClarityIcon,
  EnduranceIcon,
  EnergyIcon,
  FocusIcon,
} from './icons'
import styles from './OreonEffectSection.module.css'

export function OreonEffectSection() {
  const t = useDictionary()
  const copy = t.sections.effect
  const { activeFlavor } = useFlavor()
  const [activeBenefit, setActiveBenefit] = useState(0)
  const sectionRef = useScrollReveal<HTMLElement>()
  const benefits = [
    { key: 'energy', label: copy.benefitEnergy, Icon: EnergyIcon },
    { key: 'focus', label: copy.benefitFocus, Icon: FocusIcon },
    { key: 'clarity', label: copy.benefitClarity, Icon: ClarityIcon },
    { key: 'endurance', label: copy.benefitEndurance, Icon: EnduranceIcon },
  ]

  function scrollToScience() {
    document.getElementById('science')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      id="effect"
      className={styles.section}
      data-tone="stage"
      data-flavor={activeFlavor.id}
      aria-labelledby="effect-title"
    >
      <div className={styles.media} data-reveal>
        <img
          src={assetUrl('/media/effect/athlete-clean-wide-1920.webp?v=4')}
          srcSet={`${assetUrl('/media/effect/athlete-clean-wide-1440.webp?v=4')} 1440w, ${assetUrl('/media/effect/athlete-clean-wide-1920.webp?v=4')} 1920w, ${assetUrl('/media/effect/athlete-clean-wide-2560.webp?v=4')} 2560w`}
          sizes="100vw"
          width={2560}
          height={1534}
          alt={copy.imageAlt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <span className={styles.scrim} aria-hidden="true" />
      <span className={styles.atmosphere} aria-hidden="true" />
      <span className={styles.seam} aria-hidden="true" />

      <Container>
        <div className={styles.grid}>
          <div className={styles.copy} data-reveal>
            <Text variant="eyebrow" tone="accent">
              {copy.eyebrow}
            </Text>

            <h2
              id="effect-title"
              className={styles.title}
              aria-label={`${copy.titleLine1} ${copy.titleLine2} ${copy.titleLine3}`}
            >
              <span>{copy.titleLine1}</span>
              <span>{copy.titleLine2}</span>
              <span>{copy.titleLine3}</span>
            </h2>

            <Text variant="bodyLarge" tone="muted" className={styles.description}>
              {copy.descriptionLine1}
              <br />
              {copy.descriptionLine2}
              <br />
              {copy.descriptionLine3}
            </Text>

            <Button
              variant="secondary"
              className={styles.cta}
              onClick={scrollToScience}
            >
              <span className={styles.ctaLabel}>
                {copy.cta}
                <ArrowIcon />
              </span>
            </Button>
          </div>

          <div className={styles.benefits} data-reveal>
            <ul className={styles.list} aria-label={copy.benefitsLabel}>
              {benefits.map(({ key, label, Icon }, index) => (
                <li key={key}>
                  <button
                    type="button"
                    className={cn(
                      styles.benefit,
                      index === activeBenefit && styles.benefitActive,
                    )}
                    aria-pressed={index === activeBenefit}
                    onClick={() => setActiveBenefit(index)}
                  >
                    <span className={styles.benefitIndex}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.benefitIcon}>
                      <Icon />
                    </span>
                    <span className={styles.benefitLabel}>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
