import { useRef } from 'react'
import { useLocation } from 'react-router'
import { gsap } from './gsap'
import { MOTION } from './tokens'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'
import styles from './PageTransition.module.css'

export function PageTransition() {
  const overlay = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)
  const { pathname } = useLocation()

  useIsomorphicLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const element = overlay.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.set(element, {
        scaleY: 1,
        opacity: 1,
        transformOrigin: 'top center',
      })

      gsap.to(element, {
        scaleY: 0,
        duration: MOTION.slow,
        ease: MOTION.easeInOut,
        onComplete: () => gsap.set(element, { opacity: 0 }),
      })
    }, overlay)

    return () => context.revert()
  }, [pathname])

  return <div ref={overlay} className={styles.overlay} aria-hidden="true" />
}
