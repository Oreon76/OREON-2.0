import { useRef } from 'react'
import { gsap } from './gsap'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

export function usePointerParallax<T extends HTMLElement>(strength = 8) {
  const ref = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const finePointer = window.matchMedia('(min-width: 901px) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    const xTo = gsap.quickTo(element, 'x', { duration: 0.8, ease: 'power3.out' })
    const yTo = gsap.quickTo(element, 'y', { duration: 0.8, ease: 'power3.out' })

    function handleMove(event: PointerEvent) {
      const x = (event.clientX / window.innerWidth - 0.5) * strength
      const y = (event.clientY / window.innerHeight - 0.5) * strength
      xTo(x)
      yTo(y)
    }

    function handleLeave() {
      xTo(0)
      yTo(0)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('blur', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('blur', handleLeave)
      gsap.killTweensOf(element)
      gsap.set(element, { x: 0, y: 0 })
    }
  }, [strength])

  return ref
}
