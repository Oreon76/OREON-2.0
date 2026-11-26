import { useRef } from 'react'
import { gsap } from './gsap'
import { MOTION } from './tokens'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

export function useScrollReveal<T extends HTMLElement>(
  selector = '[data-reveal]',
) {
  const ref = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const items = root.querySelectorAll<HTMLElement>(selector)

      items.forEach((item) => {
        gsap.from(item, {
          y: 24,
          opacity: 0,
          duration: MOTION.slow,
          ease: MOTION.easeOut,
          scrollTrigger: {
            trigger: item,
            start: 'top 88%',
            once: true,
          },
        })
      })
    })

    return () => media.revert()
  }, [selector])

  return ref
}
