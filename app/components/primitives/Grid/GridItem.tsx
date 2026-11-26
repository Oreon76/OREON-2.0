import type { CSSProperties, ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './Grid.module.css'

type GridItemProps = {
  span?: number
  spanTablet?: number
  spanMobile?: number
  as?: ElementType
  className?: string
  children: ReactNode
}

export function GridItem({
  span = 12,
  spanTablet = span,
  spanMobile = 12,
  as: Tag = 'div',
  className,
  children,
}: GridItemProps) {
  const style = {
    '--span': span,
    '--span-tablet': spanTablet,
    '--span-mobile': spanMobile,
  } as CSSProperties

  return (
    <Tag style={style} className={cn(styles.item, className)}>
      {children}
    </Tag>
  )
}
