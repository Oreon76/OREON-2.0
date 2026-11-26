import type { ElementType } from 'react'
import { cn } from '@/lib/cn'
import styles from './Wordmark.module.css'

type WordmarkProps = {
  as?: ElementType
  className?: string
  size?: 'small' | 'default' | 'large'
}

export function Wordmark({
  as: Tag = 'span',
  className,
  size = 'default',
}: WordmarkProps) {
  return (
    <Tag
      className={cn(styles.wordmark, styles[size], className)}
      aria-label="OREON"
    >
      OREON
    </Tag>
  )
}
