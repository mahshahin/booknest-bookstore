import { cn } from '../../utils/cn'

function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
  ...props
}) {
  return (
    <div
      className={cn(
        'flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface px-6 py-12 text-center shadow-soft',
        className,
      )}
      {...props}
    >
      {icon ? (
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {icon}
        </div>
      ) : null}
      {title ? <h2 className="text-lg font-semibold text-foreground">{title}</h2> : null}
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}

export default EmptyState
