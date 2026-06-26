import { cn } from '../../utils/cn'

const variants = {
  h1: {
    as: 'h1',
    className: 'text-4xl font-semibold tracking-normal text-foreground sm:text-5xl',
  },
  h2: {
    as: 'h2',
    className: 'text-3xl font-semibold tracking-normal text-foreground sm:text-4xl',
  },
  h3: {
    as: 'h3',
    className: 'text-2xl font-semibold tracking-normal text-foreground',
  },
  subtitle: {
    as: 'p',
    className: 'text-base leading-7 text-muted-foreground sm:text-lg',
  },
}

const alignments = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

function Heading({ as, variant = 'h2', align = 'left', className = '', ...props }) {
  const config = variants[variant]
  const Component = as || config.as

  return (
    <Component
      className={cn(config.className, alignments[align], className)}
      {...props}
    />
  )
}

export default Heading
