import { useRef, type KeyboardEvent } from 'react'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { flavors } from '@/content/flavors'
import { getFlavorCopy } from '@/content/flavors/localized'
import { getFlavorMedia } from '@/content/media/flavors'
import { FlavorPlate, useFlavor } from '@/features/flavor'
import { useFlavorSwap, useScrollReveal } from '@/features/motion'
import { useDictionary, useLocale } from '@/i18n'
import { cn } from '@/lib/cn'
import styles from './FlavorsSection.module.css'

function pad(index: number) {
  return String(index + 1).padStart(2, '0')
}

export function FlavorsSection() {
  const locale = useLocale()
  const t = useDictionary()
  const copy = t.sections.flavors
  const { activeIndex, activeFlavor, selectFlavor } = useFlavor()
  const activeCopy = getFlavorCopy(activeFlavor, locale)
  const sectionRef = useScrollReveal<HTMLElement>()
  const detailRef = useFlavorSwap<HTMLDivElement>(activeFlavor.id)
  const flavorRefs = useRef<Array<HTMLButtonElement | null>>([])

  function chooseFlavor(index: number) {
    selectFlavor(index)
  }

  function chooseFromKeyboard(index: number) {
    selectFlavor(index)
    const normalized = (index + flavors.length) % flavors.length
    flavorRefs.current[normalized]?.focus()
  }

  function scrollToStage() {
    document.getElementById('flavor-stage')?.scrollIntoView({ block: 'start' })
  }

  function handleGalleryKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      chooseFromKeyboard(activeIndex + 1)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      chooseFromKeyboard(activeIndex - 1)
    }

    if (event.key === 'Home') {
      event.preventDefault()
      chooseFromKeyboard(0)
    }

    if (event.key === 'End') {
      event.preventDefault()
      chooseFromKeyboard(flavors.length - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="flavors"
      className={styles.section}
      data-tone="stage"
      data-flavor={activeFlavor.id}
      aria-labelledby="flavors-title"
    >
      <Container>
        <header className={styles.header} data-reveal>
          <div className={styles.heading}>
            <Text variant="meta" tone="accent" className={styles.eyebrow}>
              {copy.eyebrow}
            </Text>
            <h2 id="flavors-title" className={styles.title}>
              {copy.title}
            </h2>
          </div>

          <div className={styles.aside}>
            <Text variant="bodyLarge" tone="muted" className={styles.description}>
              {copy.descriptionLine1}
              <br />
              {copy.descriptionLine2}
            </Text>
            <Button
              variant="secondary"
              className={styles.cta}
              onClick={scrollToStage}
            >
              <span className={styles.ctaLabel}>
                {copy.cta}
                <ArrowIcon />
              </span>
            </Button>
          </div>
        </header>

        <div id="flavor-stage">
          <div className={styles.mobileHero}>
            <FlavorPlate
              flavorId={activeFlavor.id}
              alt={`${activeFlavor.name} — ${activeCopy.notes.join(', ')}`}
              className={styles.mobilePlate}
              sizes="100vw"
              objectPosition="center 48%"
            />
          </div>

          <div
            className={styles.gallery}
            role="group"
            aria-label={copy.choose}
            onKeyDown={handleGalleryKeyDown}
          >
          {flavors.map((flavor, index) => (
            <button
              key={flavor.id}
              ref={(element) => {
                flavorRefs.current[index] = element
              }}
              type="button"
              data-flavor={flavor.id}
              className={cn(
                styles.flavor,
                index === activeIndex && styles.flavorActive,
              )}
              aria-pressed={index === activeIndex}
              onClick={() => chooseFlavor(index)}
            >
              <span className={styles.plate}>
                <img
                  src={getFlavorMedia(flavor.id).src}
                  srcSet={getFlavorMedia(flavor.id).srcSet}
                  sizes="(min-width: 901px) 20vw, 20vw"
                  width={1280}
                  height={720}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.glow} aria-hidden="true" />
              </span>
              <span className={styles.caption}>
                <span className={styles.captionIndex}>{flavor.index}</span>
                <span className={styles.captionName}>{flavor.name}</span>
              </span>
            </button>
          ))}
          </div>
        </div>

        <div
          ref={detailRef}
          id="flavor-detail"
          className={styles.detail}
          data-reveal
        >
          <div className={styles.detailMain} aria-live="polite" aria-atomic="true">
            <span
              className={styles.detailGhost}
              data-flavor-swap
              aria-hidden="true"
            >
              {pad(activeIndex)}
            </span>
            <Text variant="eyebrow" tone="faint" data-flavor-swap>
              {copy.selected} / {pad(activeIndex)} / 05
            </Text>
            <h3 className={styles.detailName} data-flavor-swap>
              {activeFlavor.name}
            </h3>
            <p className={styles.detailNotes} data-flavor-swap>
              {activeCopy.notes.join(' / ')}
            </p>
          </div>

          <div className={styles.detailSide}>
            <span className={styles.character} data-flavor-swap>
              {activeCopy.character}
            </span>

            <div className={styles.arrows}>
              <button
                type="button"
                className={styles.arrow}
                aria-label={copy.previous}
                onClick={() => chooseFlavor(activeIndex - 1)}
              >
                <ArrowIcon className={styles.arrowLeft} />
              </button>
              <button
                type="button"
                className={styles.arrow}
                aria-label={copy.next}
                onClick={() => chooseFlavor(activeIndex + 1)}
              >
                <ArrowIcon />
              </button>
            </div>

            <div className={styles.indicator} aria-hidden="true">
              {flavors.map((flavor, index) => (
                <span
                  key={flavor.id}
                  className={cn(
                    styles.indicatorLine,
                    index === activeIndex && styles.indicatorLineActive,
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
