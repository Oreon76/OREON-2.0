import { cn } from '@/lib/cn'
import styles from './Divider.module.css'

type DividerProps = {
  label?: string
  accent?: boolean
  strong?: boolean
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export function Divider({
  label,
  accent = false,
  strong = false,
  orientation = 'horizontal',
  className,
}: DividerProps) {
  const lineClass = cn(styles.line, strong && styles.strong, accent && styles.accent)

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn(styles.vertical, strong && styles.strong, accent && styles.accent, className)}
      />
    )
  }

  if (label) {
    return (
      <div className={cn(styles.labeled, className)}>
        <span className={styles.label}>{label}</span>
        <span className={lineClass} aria-hidden="true" />
      </div>
    )
  }

  return <div role="separator" className={cn(lineClass, className)} />
}
