import { useRef } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

type SectionMotionContext = {
  gsap: typeof gsap
  ScrollTrigger: typeof ScrollTrigger
  root: HTMLElement
}

export function useSectionMotion<T extends HTMLElement = HTMLElement>(
  setup: (context: SectionMotionContext) => void | (() => void),
  deps: unknown[] = [],
) {
  const scope = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    const element = scope.current
    if (!element) return

    const context = gsap.context(() => {
      return setup({ gsap, ScrollTrigger, root: element })
    }, element)

    return () => context.revert()
    // The caller controls the dependency list intentionally.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
