import { useRef, type RefObject } from 'react'
import { gsap } from './gsap'
import { MOTION } from './tokens'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

/**
 * Animate only the changed flavor layer: backdrop, panel content and notes.
 * The initial hero entrance is handled separately.
 */
export function useFlavorMotion(
  scope: RefObject<HTMLElement | null>,
  flavorKey: string,
) {
  const firstRender = useRef(true)

  useIsomorphicLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const root = scope.current
    if (!root) return

    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline()

        timeline
          .fromTo(
            '[data-hero-media-current]',
            { opacity: 0, scale: 1.035 },
            {
              opacity: 1,
              scale: 1,
              duration: MOTION.slow,
              ease: MOTION.easeOut,
            },
            0,
          )
          .fromTo(
            '[data-hero-panel-content]',
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: MOTION.base,
              ease: MOTION.easeOut,
            },
            0.05,
          )
          .fromTo(
            '[data-hero-note]',
            { opacity: 0, x: -12 },
            {
              opacity: 1,
              x: 0,
              duration: MOTION.base,
              stagger: MOTION.stagger,
              ease: MOTION.easeOut,
            },
            0.1,
          )
      })
    }, root)

    return () => {
      media.revert()
      context.revert()
    }
  }, [scope, flavorKey])
}
