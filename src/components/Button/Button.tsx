import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Maps to the Figma property "Variant". */
  variant?: Variant
  /** Maps to the Figma property "Size". */
  size?: Size
  /** Shows a spinner and blocks clicks while an action is running. */
  loading?: boolean
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 rounded font-medium transition-colors cursor-pointer ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed disabled:bg-surface-disabled disabled:text-text-secondary disabled:border-transparent'

const variants: Record<Variant, string> = {
  primary:
    'bg-action-primary text-on-action enabled:hover:bg-action-primary-hover enabled:active:bg-action-primary-pressed',
  secondary:
    'bg-action-secondary-bg text-action-primary border border-border-strong enabled:hover:border-action-primary enabled:active:bg-action-secondary-pressed',
  ghost:
    'bg-transparent text-action-primary enabled:hover:bg-action-secondary-bg enabled:active:bg-action-secondary-pressed',
}

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  )
}