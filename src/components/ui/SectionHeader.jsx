import { cn } from '../../utils/cn'
import Button from './Button.jsx'
import Heading from './Heading.jsx'

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'items-center text-center sm:flex-col sm:items-center',
        className,
      )}
    >
      <div className="max-w-2xl space-y-3">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase text-primary">{eyebrow}</p>
        ) : null}
        <Heading variant="h2">{title}</Heading>
        {subtitle ? <Heading variant="subtitle">{subtitle}</Heading> : null}
      </div>

      {action ? (
        <Button as={action.as} to={action.to} variant={action.variant || 'outline'}>
          {action.children}
        </Button>
      ) : null}
    </div>
  )
}

export default SectionHeader
