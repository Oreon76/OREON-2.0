import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { MOTION } from './tokens'

type MotionProviderProps = {
  children: ReactNode
}

export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.dataset.motion = reduced ? 'off' : 'on'

    gsap.defaults({
      ease: MOTION.easeOut,
      duration: MOTION.base,
    })

    if (reduced) return

    let lenis: Lenis | null = null
    let ticker: ((time: number) => void) | null = null

    if (window.matchMedia('(min-width: 901px)').matches) {
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
      })

      lenis.on('scroll', ScrollTrigger.update)

      ticker = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(ticker)
      gsap.ticker.lagSmoothing(0)
    }

    const refresh = () => ScrollTrigger.refresh()

    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      if (ticker) gsap.ticker.remove(ticker)
      lenis?.destroy()
      gsap.ticker.lagSmoothing(500, 33)
      delete document.documentElement.dataset.motion
    }
  }, [])

  return <>{children}</>
}
