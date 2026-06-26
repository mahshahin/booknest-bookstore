import { cn } from '../../utils/cn'

const sizes = {
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-8 border-[3px]',
}

function LoadingSpinner({ size = 'md', className = '', ariaLabel = 'Loading' }) {
  return (
    <span className="inline-flex items-center" role="status" aria-label={ariaLabel}>
      <span
        className={cn(
          'inline-block animate-spin rounded-full border-current border-r-transparent',
          sizes[size],
          className,
        )}
      />
      <span className="sr-only">{ariaLabel}</span>
    </span>
  )
}

export default LoadingSpinner
