import { cn } from '@/lib/cn'
import styles from './Rule.module.css'

type RuleProps = {
  className?: string
  strong?: boolean
}

export function Rule({ className, strong = false }: RuleProps) {
  return (
    <hr
      className={cn(styles.rule, strong && styles.strong, className)}
      aria-hidden="true"
    />
  )
}
