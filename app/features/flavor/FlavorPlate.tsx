import { useEffect, useRef, useState } from 'react'
import { getFlavorMedia } from '@/content/media/flavors'
import type { FlavorId } from '@/content/flavors/types'
import { gsap } from '@/features/motion/gsap'
import { MOTION } from '@/features/motion/tokens'
import { useIsomorphicLayoutEffect } from '@/features/motion/useIsomorphicLayoutEffect'
import { cn } from '@/lib/cn'
import styles from './FlavorPlate.module.css'

type FlavorPlateProps = {
  flavorId: FlavorId
  alt: string
  className?: string
  sizes?: string
  objectPosition?: string
  priority?: boolean
}

export function FlavorPlate({
  flavorId,
  alt,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  objectPosition = 'center',
  priority = false,
}: FlavorPlateProps) {
  const [current, setCurrent] = useState(flavorId)
  const [previous, setPrevious] = useState<FlavorId | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (flavorId === current) return

    setPrevious(current)
    setCurrent(flavorId)
  }, [flavorId, current])

  useEffect(() => {
    if (!previous) return

    const timer = window.setTimeout(() => setPrevious(null), 950)
    return () => window.clearTimeout(timer)
  }, [previous])

  useIsomorphicLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }

    const image = root.current?.querySelector<HTMLImageElement>(
      '[data-flavor-plate-current]',
    )
    if (!image) return

    gsap.fromTo(
      image,
      { opacity: 0 },
      {
        opacity: 1,
        duration: MOTION.slow,
        ease: MOTION.easeOut,
      },
    )
  }, [current])

  const currentMedia = getFlavorMedia(current)
  const previousMedia = previous ? getFlavorMedia(previous) : null

  return (
    <div ref={root} className={cn(styles.plate, className)}>
      {previousMedia && (
        <img
          className={styles.previous}
          src={previousMedia.src}
          srcSet={previousMedia.srcSet}
          sizes={sizes}
          width={1280}
          height={720}
          alt=""
          aria-hidden="true"
          loading="lazy"
          style={{ objectPosition }}
        />
      )}
      <img
        key={current}
        data-flavor-plate-current
        className={styles.current}
        src={currentMedia.src}
        srcSet={currentMedia.srcSet}
        sizes={sizes}
        width={1280}
        height={720}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition }}
      />
    </div>
  )
}
