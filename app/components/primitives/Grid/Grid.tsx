import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './Grid.module.css'

type GridProps = {
  as?: ElementType
  className?: string
  children: ReactNode
}

export function Grid({ as: Tag = 'div', className, children }: GridProps) {
  return <Tag className={cn(styles.grid, className)}>{children}</Tag>
}
