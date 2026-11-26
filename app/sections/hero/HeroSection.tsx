import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { LanguageSwitch } from '@/components/patterns/LanguageSwitch'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Text } from '@/components/primitives/Text'
import { Wordmark } from '@/components/primitives/Wordmark'
import { flavors } from '@/content/flavors'
import { getFlavorCopy } from '@/content/flavors/localized'
import { getFlavorMedia } from '@/content/media/flavors'
import { useFlavor } from '@/features/flavor'
import {
  useFlavorMotion,
  useMagnetic,
  usePointerParallax,
  useSectionMotion,
} from '@/features/motion'
import { localizePath, useDictionary, useLocale } from '@/i18n'
import { cn } from '@/lib/cn'
import {
  BoltIcon,
  BoltMarkIcon,
  InfinityIcon,
  PlayIcon,
  TargetIcon,
} from './icons'
import { playHeroIntro, playHeroScroll } from './motion'
import styles from './HeroSection.module.css'

function pad(index: number) {
  return String(index + 1).padStart(2, '0')
}

export function HeroSection() {
  const locale = useLocale()
  const t = useDictionary()
  const { activeIndex, activeFlavor, selectFlavor: setActiveFlavor } = useFlavor()
  const [backdrop, setBackdrop] = useState<{
    current: number
    previous: number | null
  }>({ current: 0, previous: null })
  const railRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeCopy = getFlavorCopy(activeFlavor, locale)
  const heroRef = useSectionMotion<HTMLElement>(({ gsap, root }) => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      playHeroIntro()
      playHeroScroll(root)
    })

    return () => media.revert()
  }, [])
  const mediaRef = usePointerParallax<HTMLDivElement>(8)
  const buyRef = useMagnetic<HTMLSpanElement>(0.18)
  useFlavorMotion(heroRef, String(backdrop.current))

  useEffect(() => {
    setBackdrop((previous) =>
      previous.current === activeIndex
        ? previous
        : { current: activeIndex, previous: previous.current },
    )
  }, [activeIndex])

  useEffect(() => {
    if (backdrop.previous === null) return

    const timer = window.setTimeout(() => {
      setBackdrop((previous) =>
        previous.previous === null ? previous : { ...previous, previous: null },
      )
    }, 950)

    return () => window.clearTimeout(timer)
  }, [backdrop.previous])

  const currentFlavor = flavors[backdrop.current]
  const currentCopy = getFlavorCopy(currentFlavor, locale)
  const currentMedia = getFlavorMedia(currentFlavor.id)
  const previousMedia =
    backdrop.previous === null
      ? null
      : getFlavorMedia(flavors[backdrop.previous].id)
  const benefits = [
    {
      key: 'energy',
      line1: t.hero.benefit1Line1,
      line2: t.hero.benefit1Line2,
      Icon: BoltIcon,
    },
    {
      key: 'focus',
      line1: t.hero.benefit2Line1,
      line2: t.hero.benefit2Line2,
      Icon: TargetIcon,
    },
    {
      key: 'endurance',
      line1: t.hero.benefit3Line1,
      line2: t.hero.benefit3Line2,
      Icon: InfinityIcon,
    },
  ]

  function selectFlavor(nextIndex: number, focusRail = false) {
    const normalized = (nextIndex + flavors.length) % flavors.length

    setBackdrop((previous) =>
      previous.current === normalized
        ? previous
        : { current: normalized, previous: previous.current },
    )
    setActiveFlavor(normalized)

    if (focusRail) {
      railRefs.current[normalized]?.focus()
    }
  }

  function handleRailKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectFlavor(activeIndex + 1, true)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectFlavor(activeIndex - 1, true)
    }

    if (event.key === 'Home') {
      event.preventDefault()
      selectFlavor(0, true)
    }

    if (event.key === 'End') {
      event.preventDefault()
      selectFlavor(flavors.length - 1, true)
    }
  }

  function buyNow() {
    document.getElementById('flavors')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section ref={heroRef} className={styles.hero} data-flavor={activeFlavor.id}>
      <div ref={mediaRef} className={styles.media} data-hero-media>
        {backdrop.previous !== null && previousMedia && (
          <img
            className={styles.mediaPrevious}
            src={previousMedia.src}
            srcSet={previousMedia.srcSet}
            sizes="100vw"
            width={1280}
            height={720}
            alt=""
            aria-hidden="true"
            loading="eager"
          />
        )}
        <img
          key={currentFlavor.id}
          className={styles.mediaCurrent}
          data-hero-media-current
          src={currentMedia.src}
          srcSet={currentMedia.srcSet}
          sizes="100vw"
          width={1280}
          height={720}
          alt={`${currentFlavor.name} — ${currentCopy.notes.join(', ')}`}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <header className={styles.topbar} data-hero-topbar>
        <Link
          className={styles.brandLink}
          to={localizePath('/', locale)}
          aria-label={t.nav.home}
        >
          <Wordmark className={styles.heroWordmark} />
        </Link>

        <nav className={styles.nav} aria-label={t.nav.primary}>
          <a className={styles.navLink} href="#flavors">
            {t.nav.product}
          </a>
          <a className={styles.navLink} href="#flavors">
            {t.nav.flavors}
          </a>
          <a className={styles.navLink} href="#footer">
            {t.nav.about}
          </a>
          <span
            className={cn(styles.navLink, styles.navSoon)}
            aria-disabled="true"
            title={t.nav.soon}
          >
            {t.nav.science}
          </span>
          <span
            className={cn(styles.navLink, styles.navSoon)}
            aria-disabled="true"
            title={t.nav.soon}
          >
            {t.nav.faq}
          </span>
        </nav>

        <div className={styles.topMeta}>
          <LanguageSwitch />
          <span ref={buyRef} className={styles.buyWrap}>
            <Button
              variant="secondary"
              size="sm"
              className={styles.navBuy}
              onClick={buyNow}
            >
              <span className={styles.navBuyLabel}>
                {t.nav.buy}
                <ArrowIcon />
              </span>
            </Button>
          </span>
        </div>
      </header>

      <div className={styles.masthead} data-hero-masthead>
        <span className={styles.badge} data-hero-badge>
          <BoltMarkIcon />
          <span>{t.hero.badge}</span>
        </span>
        <h1 className={styles.brandMark} data-hero-brand>
          <span className={styles.brandStretch}>OREON</span>
          <span className={styles.brandSr}> {t.meta.home.heading}</span>
        </h1>
      </div>

      <div className={styles.content}>
        <div className={styles.campaign} data-hero-campaign>
          <h2 className={styles.slogan}>
            <span>{t.hero.sloganLine1}</span>
            <span>{t.hero.sloganLine2}</span>
          </h2>

          <Text variant="bodyLarge" tone="muted" className={styles.copy}>
            {t.hero.descriptionLine1}{' '}
            <br className={styles.copyBreak} />
            {t.hero.descriptionLine2}
          </Text>

          <div className={styles.actions}>
            <Button
              variant="accent"
              size="lg"
              className={styles.buyButton}
              onClick={buyNow}
            >
              <span className={styles.buyLabel}>
                {t.nav.buy}
                <ArrowIcon />
              </span>
            </Button>
            <a className={styles.filmButton} href="#effect">
              <span className={styles.playCircle} aria-hidden="true">
                <PlayIcon />
              </span>
              {t.hero.watchFilm}
            </a>
          </div>

          <ul className={styles.benefits}>
            {benefits.map(({ key, line1, line2, Icon }) => (
              <li key={key} className={styles.benefit}>
                <Icon />
                <span className={styles.benefitLabel}>
                  {line1}
                  <br />
                  {line2}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <aside
          className={styles.flavorPanel}
          aria-label={t.hero.activeFlavor}
          data-hero-panel
        >
          <div className={styles.panelHead}>
            <span className={styles.panelCount}>
              {pad(activeIndex)} / 05
            </span>
            <span className={styles.panelRule} aria-hidden="true" />
          </div>

          <div
            key={activeFlavor.id}
            className={styles.flavorReveal}
            aria-live="polite"
            aria-atomic="true"
            data-hero-panel-content
          >
            <h3 className={styles.flavorName}>{activeFlavor.name}</h3>
            <p className={styles.notes} data-hero-note>
              {activeCopy.notes.join(', ')}.
            </p>
          </div>

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrow}
              aria-label={t.hero.previousFlavor}
              onClick={() => selectFlavor(activeIndex - 1)}
            >
              <ArrowIcon className={styles.arrowLeft} />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label={t.hero.nextFlavor}
              onClick={() => selectFlavor(activeIndex + 1)}
            >
              <ArrowIcon />
            </button>
          </div>
        </aside>
      </div>

      <div className={styles.scrollHint} aria-hidden="true" data-hero-scroll>
        <span>{t.hero.scroll}</span>
        <i data-hero-scroll-line />
      </div>

      <div id="flavor-rail" className={styles.rail} data-hero-rail>
        <div className={styles.railLabel}>
          <Text variant="eyebrow" tone="faint">
            {t.hero.flavor}
          </Text>
        </div>

        <div
          className={styles.railList}
          role="group"
          aria-label={t.hero.chooseFlavor}
          onKeyDown={handleRailKeyDown}
        >
          {flavors.map((flavor, index) => (
            <button
              key={flavor.id}
              ref={(element) => {
                railRefs.current[index] = element
              }}
              type="button"
              className={cn(
                styles.railButton,
                index === activeIndex && styles.railButtonActive,
              )}
              aria-pressed={index === activeIndex}
              onClick={() => selectFlavor(index)}
            >
              <span className={styles.railIndex}>{flavor.index}</span>
              <span className={styles.railName}>{flavor.name}</span>
            </button>
          ))}
        </div>

        <div className={styles.railHint}>
          <Text variant="eyebrow" tone="faint">
            {t.hero.oreIndex}
          </Text>
        </div>
      </div>
    </section>
  )
}
