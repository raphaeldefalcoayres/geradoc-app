import { cn } from '@/lib/utils/cn'
import { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'dark'
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-body text-xs font-semibold uppercase tracking-[0.04em] px-3 py-[5px] rounded-pill border',
        variant === 'default' && 'bg-surface-3 text-text-muted border-border',
        variant === 'accent' && 'bg-accent-light text-accent border-blue-200',
        variant === 'dark' && 'bg-primary text-white border-transparent',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
