import { cn } from '../../utils/cn'

const variants = {
  text: 'h-4 rounded-md',
  title: 'h-7 rounded-lg',
  avatar: 'size-10 rounded-full',
  thumbnail: 'aspect-[4/3] rounded-xl',
  block: 'h-24 rounded-2xl',
}

function Skeleton({ variant = 'block', className = '', ...props }) {
  return (
    <div
      className={cn('animate-pulse bg-muted', variants[variant], className)}
      aria-hidden="true"
      {...props}
    />
  )
}

export default Skeleton
