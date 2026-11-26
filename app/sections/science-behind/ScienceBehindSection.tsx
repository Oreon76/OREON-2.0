import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { useFlavor } from '@/features/flavor'
import { useScrollReveal } from '@/features/motion'
import { useDictionary } from '@/i18n'
import { cn } from '@/lib/cn'
import { assetUrl } from '@/lib/assetUrl'
import styles from './ScienceBehindSection.module.css'

export function ScienceBehindSection() {
  const t = useDictionary()
  const copy = t.sections.scienceBehind
  const { activeFlavor } = useFlavor()
  const sectionRef = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      id="science-behind"
      className={styles.section}
      data-tone="stage"
      data-flavor={activeFlavor.id}
      aria-labelledby="science-behind-title"
    >
      <div className={styles.backdrop}>
        <div className={styles.backdropSticky}>
          <img
            className={styles.lab}
            src={assetUrl('/media/science-behind/lab-1280.webp')}
            srcSet={`${assetUrl('/media/science-behind/lab-1280.webp')} 1280w, ${assetUrl('/media/science-behind/lab-1920.webp')} 1920w`}
            sizes="100vw"
            width={1280}
            height={720}
            alt={copy.imageAlt}
            loading="lazy"
            decoding="async"
          />
          <span className={styles.scrim} aria-hidden="true" />
          <span className={styles.glow} aria-hidden="true" />
        </div>
      </div>

      <Container className={styles.overlay}>
        <header className={styles.intro} data-reveal>
          <div className={styles.introMeta}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {copy.eyebrow}
            </span>
            <Text variant="meta" tone="faint" className={styles.concept}>
              {copy.concept}
            </Text>
          </div>

          <h2
            id="science-behind-title"
            className={styles.title}
            aria-label={`${copy.titleLine1} ${copy.titleLine2}`}
          >
            <span>{copy.titleLine1}</span>
            <span>{copy.titleLine2}</span>
          </h2>

          <Text as="p" variant="bodyLarge" tone="muted" className={styles.lead}>
            {copy.introLine1}
            <br />
            {copy.introLine2}
          </Text>

          <span className={styles.scrollMark} aria-hidden="true">
            <span />
          </span>
        </header>

        <ol className={styles.timeline}>
          {copy.stages.map((stage, index) => (
            <li
              key={stage.number}
              className={cn(styles.stage, index % 2 === 1 && styles.stageEven)}
              data-reveal
            >
              <div className={styles.stageMeta} data-number={stage.number}>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
              </div>

              <div className={styles.stageBody}>
                <span className={styles.stageDot} aria-hidden="true" />
                <p className={styles.stageText}>{stage.body}</p>

                {index === copy.stages.length - 1 && (
                  <figure className={styles.result}>
                    <img
                      src={assetUrl('/media/science/can-1024.webp')}
                      width={1024}
                      height={1536}
                      alt={copy.resultAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className={styles.resultCaption}>
                      {copy.resultCaption}
                    </figcaption>
                  </figure>
                )}
              </div>
            </li>
          ))}
        </ol>

        <footer className={styles.final} data-reveal>
          <span className={styles.finalRule} aria-hidden="true" />
          <h3
            className={styles.finalTitle}
            aria-label={`${copy.finalLine1} ${copy.finalLine2}`}
          >
            <span>{copy.finalLine1}</span>
            <span>{copy.finalLine2}</span>
          </h3>
          <p className={styles.finalTagline}>{copy.tagline}</p>
          <p className={styles.finalNote}>{copy.note}</p>
        </footer>
      </Container>
    </section>
  )
}
