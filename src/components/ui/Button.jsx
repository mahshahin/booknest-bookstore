import { cn } from '../../utils/cn'
import LoadingSpinner from './LoadingSpinner.jsx'

const variants = {
  primary:
    'bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/90 hover:shadow-glow',
  secondary:
    'bg-secondary text-secondary-foreground shadow-sm shadow-foreground/5 hover:bg-secondary/80',
  outline:
    'border border-border bg-background/80 text-foreground shadow-sm backdrop-blur hover:border-border-strong hover:bg-muted',
  ghost: 'text-foreground hover:bg-muted',
  danger:
    'bg-danger text-danger-foreground shadow-sm shadow-danger/20 hover:bg-danger/90',
}

const sizes = {
  sm: 'h-9 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-11 gap-2.5 px-5 text-base',
}

function Button({
  as: Component = 'button',
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl font-medium transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:pointer-events-none disabled:opacity-50',
        'active:scale-[0.98]',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        fullWidth && 'w-full',
        className,
      )}
      aria-busy={isLoading || undefined}
      type={Component === 'button' ? type : undefined}
      {...props}
      disabled={Component === 'button' ? isLoading || props.disabled : undefined}
    >
      {isLoading ? <LoadingSpinner size="sm" ariaLabel="Loading" /> : null}
      {children}
    </Component>
  )
}

export default Button
