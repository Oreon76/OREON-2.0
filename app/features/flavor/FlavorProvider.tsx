import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import { flavors } from '@/content/flavors'

type FlavorContextValue = {
  activeIndex: number
  activeFlavor: (typeof flavors)[number]
  selectFlavor: (index: number) => void
  next: () => void
  previous: () => void
}

const FlavorContext = createContext<FlavorContextValue | null>(null)

export function FlavorProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const selectFlavor = useCallback((index: number) => {
    setActiveIndex(((index % flavors.length) + flavors.length) % flavors.length)
  }, [])

  const next = useCallback(() => {
    setActiveIndex((index) => (index + 1) % flavors.length)
  }, [])

  const previous = useCallback(() => {
    setActiveIndex((index) => (index - 1 + flavors.length) % flavors.length)
  }, [])

  return (
    <FlavorContext.Provider
      value={{
        activeIndex,
        activeFlavor: flavors[activeIndex],
        selectFlavor,
        next,
        previous,
      }}
    >
      {children}
    </FlavorContext.Provider>
  )
}

export function useFlavor() {
  const context = useContext(FlavorContext)
  if (!context) {
    throw new Error('useFlavor must be used inside FlavorProvider')
  }
  return context
}
