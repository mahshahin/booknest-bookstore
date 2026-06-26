import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const variants = {
  elevated: 'border border-border/70 bg-card shadow-lg shadow-foreground/5',
  outline: 'border border-border bg-card',
  ghost: 'bg-transparent',
}

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
}

function Card({
  variant = 'elevated',
  padding = 'md',
  hover = true,
  className ,
  ...props
}) {
  return (
    <motion.article
      className={cn(
        'rounded-2xl transition-shadow duration-200',
        variants[variant] ?? variants.elevated,
        paddings[padding] ?? paddings.md,
        className,
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      {...props}
    />
  )
}

export default Card
