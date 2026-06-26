import { cn } from '../../utils/cn'

const maxWidths = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[88rem]',
  full: 'max-w-none',
}

function Container({ as: Component = 'div', size = 'lg', className = '', ...props }) {
  return (
    <Component
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', maxWidths[size], className)}
      {...props}
    />
  )
}

export default Container
