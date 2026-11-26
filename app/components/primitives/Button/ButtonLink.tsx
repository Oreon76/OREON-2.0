import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import type { ButtonSize, ButtonVariant } from './Button'
import styles from './Button.module.css'

type ButtonLinkProps = {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
  'aria-label'?: string
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  'aria-label': ariaLabel,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      className={cn(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        className,
      )}
    >
      <span className={styles.label}>{children}</span>
    </Link>
  )
}
