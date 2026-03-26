import { Badge } from './badge'
import { cn } from '@/lib/utils/cn'
import React from 'react'

interface PageHeaderProps {
  badge?: string
  title: string
  subtitle?: string
  className?: string
  actions?: React.ReactNode
}

export function PageHeader({ badge, title, subtitle, className, actions }: PageHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between gap-4 mb-8', className)}>
      <div className="flex flex-col gap-3">
        {badge && <Badge variant="default">{badge}</Badge>}
        <h1 className="font-display text-3xl font-extrabold text-text-primary tracking-[-0.03em] leading-[1.15]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-text-secondary font-body text-base leading-relaxed max-w-[56ch]">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex-shrink-0">{actions}</div>}
    </div>
  )
}
