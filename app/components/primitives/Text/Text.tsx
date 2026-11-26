import { createElement, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './Text.module.css'

export type TextVariant =
  | 'display0'
  | 'display'
  | 'display2'
  | 'display3'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'quote'
  | 'bodyLarge'
  | 'body'
  | 'small'
  | 'caption'
  | 'legal'
  | 'meta'
  | 'eyebrow'
  | 'index'
  | 'price'
  | 'label'

export type TextTone = 'default' | 'muted' | 'faint' | 'accent' | 'signature'

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  variant?: TextVariant
  tone?: TextTone
  children?: ReactNode
}

export function Text({
  as = 'p',
  variant = 'body',
  tone = 'default',
  className,
  children,
  ...rest
}: TextProps) {
  return createElement(
    as,
    {
      className: cn(
        styles.text,
        styles[variant],
        tone !== 'default' && styles[tone],
        className,
      ),
      ...rest,
    },
    children,
  )
}
