import { cn } from '@/lib/utils/cn'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-body font-semibold rounded-btn transition-all duration-[220ms] ease-out select-none',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none',
          variant === 'primary' && 'bg-linear-to-b from-primary to-black text-white shadow-btn hover:-translate-y-px hover:shadow-btn-hover active:scale-[0.98]',
          variant === 'secondary' && 'bg-white text-primary border border-border shadow-sm hover:-translate-y-px hover:shadow-card active:scale-[0.98]',
          variant === 'ghost' && 'bg-transparent text-text-secondary hover:text-primary',
          size === 'sm' && 'px-[18px] py-[10px] text-sm',
          size === 'md' && 'px-6 py-[14px] text-base',
          size === 'lg' && 'px-8 py-[17px] text-lg',
          className
        )}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export { Button }
