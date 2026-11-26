import { useRef } from 'react'
import { gsap } from './gsap'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

export function useMagnetic<T extends HTMLElement>(strength = 0.22) {
  const ref = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    const xTo = gsap.quickTo(element, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(element, 'y', { duration: 0.4, ease: 'power3.out' })

    function handleMove(event: PointerEvent) {
      const rect = element!.getBoundingClientRect()
      xTo((event.clientX - (rect.left + rect.width / 2)) * strength)
      yTo((event.clientY - (rect.top + rect.height / 2)) * strength)
    }

    function handleLeave() {
      xTo(0)
      yTo(0)
    }

    element.addEventListener('pointermove', handleMove)
    element.addEventListener('pointerleave', handleLeave)

    return () => {
      element.removeEventListener('pointermove', handleMove)
      element.removeEventListener('pointerleave', handleLeave)
      gsap.killTweensOf(element)
      gsap.set(element, { x: 0, y: 0 })
    }
  }, [strength])

  return ref
}
