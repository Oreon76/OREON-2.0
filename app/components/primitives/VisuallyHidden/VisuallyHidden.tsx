import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './VisuallyHidden.module.css'

type VisuallyHiddenProps = {
  as?: 'span' | 'div'
  className?: string
  children: ReactNode
}

export function VisuallyHidden({
  as: Tag = 'span',
  className,
  children,
}: VisuallyHiddenProps) {
  return <Tag className={cn(styles.root, className)}>{children}</Tag>
}
