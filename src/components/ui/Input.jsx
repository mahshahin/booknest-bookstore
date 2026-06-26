import { useId } from 'react'
import { cn } from '../../utils/cn'

function Input({
  id,
  label,
  hint,
  error,
  leftElement,
  rightElement,
  className = '',
  inputClassName = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const describedBy = [
    hint ? `${inputId}-hint` : null,
    error ? `${inputId}-error` : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cn('w-full space-y-2', className)}>
      {label ? (
        <label className="block text-sm font-medium text-foreground" htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <div className="relative">
        {leftElement ? (
          <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
            {leftElement}
          </div>
        ) : null}

        <input
          id={inputId}
          className={cn(
            'h-11 w-full rounded-xl border border-input bg-surface px-3 text-sm text-foreground shadow-sm shadow-foreground/5 outline-none transition-all',
            'placeholder:text-muted-foreground',
            'hover:border-border-strong',
            'focus:border-ring focus:ring-4 focus:ring-ring/15',
            'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60',
            leftElement && 'pl-10',
            rightElement && 'pr-10',
            error && 'border-danger focus:border-danger focus:ring-danger/15',
            inputClassName,
          )}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? 'true' : undefined}
          {...props}
        />

        {rightElement ? (
          <div className="absolute inset-y-0 right-3 flex items-center text-muted-foreground">
            {rightElement}
          </div>
        ) : null}
      </div>

      {hint ? (
        <p className="text-sm text-muted-foreground" id={`${inputId}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="text-sm font-medium text-danger" id={`${inputId}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default Input
