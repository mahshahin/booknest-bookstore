import { cn } from '../../utils/cn'

const spacings = {
  none: 'py-0',
  sm: 'py-8 sm:py-10',
  md: 'py-12 sm:py-16',
  lg: 'py-16 sm:py-24',
  xl: 'py-20 sm:py-32',
}

function Section({ as: Component = 'section', spacing = 'md', className = '', ...props }) {
  return <Component className={cn(spacings[spacing], className)} {...props} />
}

export default Section
