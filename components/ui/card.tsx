import { cn } from '@/lib/utils/cn'
import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg'
  hoverable?: boolean
}

export function Card({ className, padding = 'md', hoverable, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-border rounded-card shadow-card',
        padding === 'sm' && 'p-5',
        padding === 'md' && 'p-8',
        padding === 'lg' && 'p-[clamp(24px,3vw,40px)]',
        hoverable && 'transition-all duration-[220ms] ease-out cursor-pointer hover:-translate-y-1 hover:shadow-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
