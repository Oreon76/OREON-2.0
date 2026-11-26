import { gsap } from '@/features/motion/gsap'
import { MOTION } from '@/features/motion/tokens'

export function playHeroIntro() {
  const timeline = gsap.timeline({
    defaults: { ease: MOTION.easeOut },
  })

  timeline
    .from(
      '[data-hero-brand]',
      {
        opacity: 0,
        yPercent: 16,
        clipPath: 'inset(0 0 100% 0)',
        duration: MOTION.hero,
      },
      0,
    )
    .from(
      '[data-hero-media-current]',
      {
        opacity: 0,
        scale: 1.04,
        duration: MOTION.hero,
      },
      0,
    )
    .from(
      '[data-hero-topbar] > *',
      {
        opacity: 0,
        y: -16,
        duration: MOTION.base,
        stagger: MOTION.stagger,
      },
      0.12,
    )
    .from(
      '[data-hero-badge]',
      {
        opacity: 0,
        y: -10,
        duration: MOTION.base,
      },
      0.2,
    )
    .from(
      '[data-hero-campaign] > *',
      {
        opacity: 0,
        y: 24,
        duration: MOTION.slow,
        stagger: MOTION.stagger,
      },
      0.35,
    )
    .from(
      '[data-hero-panel]',
      {
        opacity: 0,
        y: 24,
        duration: MOTION.slow,
      },
      0.45,
    )
    .from(
      '[data-hero-rail]',
      {
        opacity: 0,
        yPercent: 18,
        duration: MOTION.slow,
      },
      0.5,
    )
    .from(
      '[data-hero-scroll]',
      {
        opacity: 0,
        duration: MOTION.base,
      },
      0.8,
    )

  gsap.fromTo(
    '[data-hero-scroll-line]',
    { scaleY: 0.35, opacity: 0.35 },
    {
      scaleY: 1,
      opacity: 1,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: MOTION.hero,
    },
  )

  return timeline
}

export function playHeroScroll(root: HTMLElement) {
  gsap.to('[data-hero-media]', {
    scale: 1.04,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
    },
  })

  gsap.to('[data-hero-brand]', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: '45% top',
      scrub: 0.6,
    },
  })
}
