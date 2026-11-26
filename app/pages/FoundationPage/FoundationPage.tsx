import { LanguageSwitch } from '@/components/patterns/LanguageSwitch'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Divider } from '@/components/primitives/Divider'
import { Grid, GridItem } from '@/components/primitives/Grid'
import { Text, type TextVariant } from '@/components/primitives/Text'
import { Wordmark } from '@/components/primitives/Wordmark'
import { flavors } from '@/content/flavors'
import { getFlavorCopy } from '@/content/flavors/localized'
import { useScrollReveal } from '@/features/motion'
import { useDictionary, useLocale } from '@/i18n'
import styles from './FoundationPage.module.css'

const corePalette = [
  { name: 'Black', token: '--black-1000', hex: '#050607' },
  { name: 'Obsidian', token: '--obsidian-950', hex: '#08090A' },
  { name: 'Graphite 900', token: '--graphite-900', hex: '#121417' },
  { name: 'Graphite 700', token: '--graphite-700', hex: '#24282D' },
  { name: 'Silver 500', token: '--silver-500', hex: '#858C93' },
  { name: 'Silver 300', token: '--silver-300', hex: '#D0D4D8' },
  { name: 'Bone 50', token: '--bone-50', hex: '#F4EFE5' },
  { name: 'Bone 200', token: '--bone-200', hex: '#DED4C2' },
] as const

const signatureChips = [
  { label: 'Fill', token: '--accent' },
  { label: 'Text', token: '--accent-text' },
  { label: 'Deep', token: '--accent-deep' },
  { label: 'Ink', token: '--accent-ink' },
] as const

const typeSpecimens: Array<{
  label: string
  variant: TextVariant
  text: string
}> = [
  { label: 'Display 0 / 19vw', variant: 'display0', text: 'Current.' },
  { label: 'Display 1 / 13vw', variant: 'display', text: 'A house of current.' },
  { label: 'Display 2 / 9vw', variant: 'display2', text: 'Five signatures.' },
  { label: 'Display 3 / 6vw', variant: 'display3', text: 'The Ore Index.' },
  { label: 'H1 / 4rem', variant: 'h1', text: 'Energy, with a signature.' },
  { label: 'H2 / 2.75rem', variant: 'h2', text: 'Five records. One contract.' },
  { label: 'H3 / 1.75rem', variant: 'h3', text: 'Built for the night.' },
  { label: 'H4 / 1.25rem', variant: 'h4', text: 'Serve cold. Read slowly.' },
  {
    label: 'Quote / Italic',
    variant: 'quote',
    text: '“Energy is not noise. It is a current.”',
  },
  {
    label: 'Body large / 18',
    variant: 'bodyLarge',
    text: 'For the ones still working at 2 a.m.',
  },
  {
    label: 'Body / 16',
    variant: 'body',
    text: 'Short declaratives. Concrete nouns. No exclamation marks.',
  },
  {
    label: 'Small / 14',
    variant: 'small',
    text: 'Editorial caption for a macro plate.',
  },
  {
    label: 'Caption / 13',
    variant: 'caption',
    text: 'Lime oil, ginger heat, white pepper finish.',
  },
  {
    label: 'Legal / 12',
    variant: 'legal',
    text: 'Contains caffeine. Not recommended for children or pregnant women.',
  },
]

const microSpecimens: Array<{
  label: string
  variant: TextVariant
  text: string
  tone?: 'accent' | 'signature'
}> = [
  { label: 'Eyebrow', variant: 'eyebrow', text: 'The Ore Index', tone: 'accent' },
  { label: 'Meta', variant: 'meta', text: 'II — Berry Impact / 330 ml' },
  { label: 'Index', variant: 'index', text: 'II', tone: 'signature' },
  { label: 'Price', variant: 'price', text: '€4.50' },
  { label: 'Label', variant: 'label', text: 'Add to case' },
  { label: 'Caption', variant: 'caption', text: 'Lime · ginger · white pepper' },
]

const gridSamples = [
  { span: 7, label: '07 / Editorial' },
  { span: 5, label: '05 / Specimen' },
  { span: 4, label: '04' },
  { span: 4, label: '04' },
  { span: 4, label: '04' },
  { span: 3, label: '03' },
  { span: 6, label: '06 / Plate' },
  { span: 3, label: '03' },
] as const

const spacingScale = [
  { token: '--space-1', label: '04' },
  { token: '--space-2', label: '08' },
  { token: '--space-3', label: '12' },
  { token: '--space-4', label: '16' },
  { token: '--space-6', label: '24' },
  { token: '--space-8', label: '32' },
  { token: '--space-12', label: '48' },
  { token: '--space-16', label: '64' },
  { token: '--space-24', label: '96' },
  { token: '--space-32', label: '128' },
] as const

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' })
}

export function FoundationPage() {
  const locale = useLocale()
  const t = useDictionary()
  const copy = t.foundation
  const pageRef = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={pageRef} className={styles.page}>
      <Container>
        <header className={styles.masthead}>
          <Wordmark />
          <div className={styles.mastheadMeta}>
            <Text variant="meta" tone="muted">
              {copy.masthead}
            </Text>
            <Text variant="meta" tone="faint">
              26.11.2026
            </Text>
            <LanguageSwitch />
          </div>
        </header>
      </Container>

      <Container>
        <section className={styles.intro} aria-labelledby="identity-title">
          <div className={styles.introMeta}>
            <Text variant="eyebrow" tone="muted">
              {copy.kicker}
            </Text>
            <Text variant="eyebrow" tone="faint">
              {copy.kicker2}
            </Text>
          </div>

          <Text id="identity-title" as="h1" variant="display0" className={styles.introTitle}>
            {copy.title}
          </Text>

          <div className={styles.introFoot}>
            <Text variant="bodyLarge" tone="muted">
              {copy.intro}
            </Text>
            <div className={styles.introStatus}>
              <Text variant="eyebrow" tone="faint">
                {copy.status}
              </Text>
              <Text variant="meta">{copy.statusValue}</Text>
              <Text variant="eyebrow" tone="faint">
                {copy.next}
              </Text>
              <Text variant="meta">{copy.nextValue}</Text>
            </div>
          </div>
        </section>
      </Container>

      <Container>
        <section id="palette" className={styles.section} aria-labelledby="palette-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.palette.label}
            </Text>
            <div>
              <Text as="h2" id="palette-title" variant="h2">
                {copy.sections.palette.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.palette.note}
              </Text>
            </div>
          </div>

          <div className={styles.paletteGrid}>
            {corePalette.map((swatch) => (
              <div key={swatch.token} className={styles.paletteCard}>
                <div
                  className={styles.paletteSwatch}
                  style={{ background: `var(${swatch.token})` }}
                />
                <div className={styles.paletteMeta}>
                  <Text variant="meta" tone="muted">
                    {swatch.name}
                  </Text>
                  <Text variant="meta" tone="faint">
                    {swatch.hex}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section id="signatures" className={styles.section} aria-labelledby="signatures-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.signatures.label}
            </Text>
            <div>
              <Text as="h2" id="signatures-title" variant="h2">
                {copy.sections.signatures.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.signatures.note}
              </Text>
            </div>
          </div>

          <div className={styles.signatureLegend}>
            <Text variant="eyebrow" tone="faint">
              Fill
            </Text>
            <Text variant="eyebrow" tone="faint">
              Text
            </Text>
            <Text variant="eyebrow" tone="faint">
              Deep
            </Text>
            <Text variant="eyebrow" tone="faint">
              Ink
            </Text>
          </div>

          <div className={styles.signatureList}>
            {flavors.map((flavor) => {
              const flavorCopy = getFlavorCopy(flavor, locale)

              return (
                <article
                  key={flavor.id}
                  className={styles.signatureRow}
                  data-flavor={flavor.id}
                >
                  <Text variant="index" tone="signature" className={styles.signatureIndex}>
                    {flavor.index}
                  </Text>
                  <div className={styles.signatureName}>
                    <Text as="h3" variant="h3">
                      {flavor.name}
                    </Text>
                    <Text variant="meta" tone="faint">
                      {flavorCopy.notes.join(' / ')}
                    </Text>
                  </div>
                  <div className={styles.signatureChips}>
                    {signatureChips.map((chip) => (
                      <span
                        key={chip.token}
                        className={styles.signatureChip}
                        style={{ background: `var(${chip.token})` }}
                        title={`${chip.label} / var(${chip.token})`}
                      />
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </Container>

      <Container>
        <section id="type" className={styles.section} aria-labelledby="type-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.typography.label}
            </Text>
            <div>
              <Text as="h2" id="type-title" variant="h2">
                {copy.sections.typography.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.typography.note}
              </Text>
            </div>
          </div>

          <div className={styles.typeList}>
            {typeSpecimens.map((specimen) => (
              <div key={specimen.label} className={styles.typeRow}>
                <Text variant="eyebrow" tone="faint">
                  {specimen.label}
                </Text>
                <Text variant={specimen.variant}>{specimen.text}</Text>
              </div>
            ))}
          </div>

          <Divider label={copy.microDivider} className={styles.microDivider} />

          <div className={styles.microGrid}>
            {microSpecimens.map((specimen) => (
              <div key={specimen.label} className={styles.microCard}>
                <Text variant="eyebrow" tone="faint">
                  {specimen.label}
                </Text>
                <Text variant={specimen.variant} tone={specimen.tone}>
                  {specimen.text}
                </Text>
              </div>
            ))}
            <div className={styles.microCard}>
              <Text variant="eyebrow" tone="faint">
                Inline link
              </Text>
              <a className={styles.inlineLink} href="#components">
                Read the specimen
              </a>
            </div>
          </div>
        </section>
      </Container>

      <Container>
        <section id="grid" className={styles.section} aria-labelledby="grid-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.grid.label}
            </Text>
            <div>
              <Text as="h2" id="grid-title" variant="h2">
                {copy.sections.grid.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.grid.note}
              </Text>
            </div>
          </div>

          <div className={styles.gridSpecimen}>
            <Grid>
              {gridSamples.map((sample, index) => (
                <GridItem key={`${sample.label}-${index}`} span={sample.span}>
                  <div className={styles.gridCell}>
                    <Text variant="meta" tone="faint">
                      {sample.label}
                    </Text>
                  </div>
                </GridItem>
              ))}
            </Grid>
          </div>

          <div className={styles.spacingBlock}>
            <div className={styles.spacingHead}>
              <Text variant="eyebrow" tone="faint">
                Spacing / 4 pt base
              </Text>
              <Text variant="eyebrow" tone="faint">
                px
              </Text>
            </div>
            {spacingScale.map((step) => (
              <div key={step.token} className={styles.spacingRow}>
                <Text variant="meta" tone="faint">
                  {step.label}
                </Text>
                <span
                  className={styles.spacingBar}
                  style={{ width: `var(${step.token})` }}
                />
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section id="components" className={styles.section} aria-labelledby="components-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.components.label}
            </Text>
            <div>
              <Text as="h2" id="components-title" variant="h2">
                {copy.sections.components.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.components.note}
              </Text>
            </div>
          </div>

          <div className={styles.componentBlock}>
            <Text variant="eyebrow" tone="faint">
              Buttons / variants
            </Text>
            <div className={styles.buttonRow}>
              <Button onClick={() => scrollToSection('palette')}>Primary</Button>
              <Button variant="secondary" onClick={() => scrollToSection('signatures')}>
                Secondary
              </Button>
              <Button variant="ghost" onClick={() => scrollToSection('type')}>
                Ghost
              </Button>
              <Button variant="link" onClick={() => scrollToSection('grid')}>
                Link
              </Button>
              <span data-flavor="citrus">
                <Button variant="accent" onClick={() => scrollToSection('signatures')}>
                  Accent
                </Button>
              </span>
            </div>
          </div>

          <div className={styles.componentBlock}>
            <Text variant="eyebrow" tone="faint">
              Buttons / sizes
            </Text>
            <div className={styles.buttonRow}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          <div className={styles.componentBlock}>
            <Text variant="eyebrow" tone="faint">
              Buttons / states
            </Text>
            <div className={styles.buttonRow}>
              <Button>Default</Button>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </div>
          </div>

          <div className={styles.componentBlock}>
            <Text variant="eyebrow" tone="faint">
              Dividers
            </Text>
            <div className={styles.dividerStack}>
              <Divider />
              <Divider strong />
              <span data-flavor="berry">
                <Divider accent />
              </span>
              <Divider label="01 — Specimen" />
              <div className={styles.verticalDividerRow}>
                <Text variant="meta" tone="muted">
                  Index I
                </Text>
                <Divider orientation="vertical" />
                <Text variant="meta" tone="muted">
                  Citrus Strike
                </Text>
              </div>
            </div>
          </div>
        </section>
      </Container>

      <Container>
        <section id="tones" className={styles.section} aria-labelledby="tones-title">
          <div className={styles.sectionHead} data-reveal>
            <Text variant="meta" tone="muted">
              {copy.sections.tones.label}
            </Text>
            <div>
              <Text as="h2" id="tones-title" variant="h2">
                {copy.sections.tones.title}
              </Text>
              <Text variant="body" tone="muted" className={styles.sectionNote}>
                {copy.sections.tones.note}
              </Text>
            </div>
          </div>

          <div className={styles.toneGrid}>
            <div className={styles.tonePanel} data-tone="archive">
              <div className={styles.toneMeta}>
                <Text variant="eyebrow" tone="muted">
                  {copy.tone.archive}
                </Text>
                <Text variant="meta" tone="faint">
                  {copy.tone.archiveMeta}
                </Text>
              </div>
              <Text as="h2" variant="h2">
                {copy.tone.archiveTitle}
              </Text>
              <Text variant="body" tone="muted">
                {copy.tone.archiveBody}
              </Text>
              <Divider label={copy.tone.archiveSurface} />
              <div className={styles.toneActions}>
                <Button variant="secondary" size="sm">
                  Specimen
                </Button>
                <Button variant="link" size="sm">
                  Read note
                </Button>
              </div>
            </div>

            <div className={styles.tonePanel} data-tone="stage">
              <div className={styles.toneMeta}>
                <Text variant="eyebrow" tone="muted">
                  {copy.tone.stage}
                </Text>
                <Text variant="meta" tone="faint">
                  {copy.tone.stageMeta}
                </Text>
              </div>
              <Text as="h2" variant="h2">
                {copy.tone.stageTitle}
              </Text>
              <Text variant="body" tone="muted">
                {copy.tone.stageBody}
              </Text>
              <Divider label={copy.tone.stageSurface} />
              <div className={styles.toneActions}>
                <span data-flavor="citrus">
                  <Button variant="accent" size="sm">
                    Specimen
                  </Button>
                </span>
                <Button variant="link" size="sm">
                  Read note
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Container>

      <Container>
        <footer className={styles.footer}>
          <Wordmark size="small" />
          <Text variant="meta" tone="faint">
            {copy.footerLine1}
          </Text>
          <Text variant="meta" tone="faint">
            {copy.footerLine2}
          </Text>
        </footer>
      </Container>
    </div>
  )
}
