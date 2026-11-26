import { useRef } from 'react'
import { gsap } from './gsap'
import { MOTION } from './tokens'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

export function useFlavorSwap<T extends HTMLElement>(
  key: string,
  selector = '[data-flavor-swap]',
) {
  const ref = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const items = root.querySelectorAll<HTMLElement>(selector)
        gsap.from(items, {
          opacity: 0,
          y: 12,
          duration: MOTION.base,
          stagger: MOTION.stagger,
          ease: MOTION.easeOut,
        })
      })
    }, root)

    return () => {
      media.revert()
      context.revert()
    }
  }, [key, selector])

  return ref
}
