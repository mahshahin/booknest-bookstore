import { cn } from '../../utils/cn'

const variants = {
  default: 'border-border bg-surface text-foreground hover:bg-muted',
  muted: 'border-transparent bg-muted text-muted-foreground hover:text-foreground',
  primary: 'border-primary/20 bg-primary/10 text-primary hover:bg-primary/15',
}

function Tag({ as: Component = 'span', variant = 'default', className = '', ...props }) {
  return (
    <Component
      className={cn(
        'inline-flex items-center rounded-lg border px-2.5 py-1 text-sm font-medium transition-colors',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

export default Tag
