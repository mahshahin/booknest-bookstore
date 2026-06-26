import { motion } from 'framer-motion'
import {
  ArrowRight,
  Atom,
  Brain,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Landmark,
  Sparkles,
  WandSparkles,
} from 'lucide-react'
import { Card } from '../ui'
import { cn } from '../../utils/cn'

const icons = {
  Atom,
  Brain,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Landmark,
  Sparkles,
  WandSparkles,
}

const cardTransition = {
  duration: 0.25,
  ease: 'easeOut',
}

function CategoryCard({ category }) {
  const Icon = icons[category.icon]

  return (
    <Card
      hover={false}
      padding="none"
      className="group min-w-[17.5rem] overflow-hidden rounded-2xl border-border/70 bg-card/80 shadow-soft backdrop-blur transition-all duration-300 hover:border-primary/70 hover:shadow-glow sm:min-w-0"
      style={{
        '--category-color': category.color,
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={cardTransition}
    >
      <a
        className="relative block min-h-64 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        href={`/categories?category=${category.id}`}
        aria-label={`Browse ${category.name} books`}
      >
        <motion.div
          className={cn(
            'absolute inset-0 -z-10 opacity-75 transition-opacity duration-300 group-hover:opacity-100',
            'bg-[radial-gradient(circle_at_20%_12%,color-mix(in_srgb,var(--category-color)_24%,transparent),transparent_34%),linear-gradient(135deg,var(--color-surface)_0%,var(--color-card)_48%,color-mix(in_srgb,var(--category-color)_10%,var(--color-card))_100%)]',
          )}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="flex items-start justify-between gap-5">
          <motion.div
            className="flex size-14 items-center justify-center rounded-full border border-white/35 bg-background/65 text-primary shadow-soft backdrop-blur-md"
            style={{ color: category.color }}
            whileHover={{ rotate: -6, scale: 1.1 }}
            transition={cardTransition}
          >
            {Icon ? <Icon aria-hidden="true" size={22} /> : null}
          </motion.div>

          <motion.div
            className="mt-1 rounded-full border border-border bg-background/55 p-2 text-muted-foreground shadow-sm backdrop-blur transition-colors duration-300 group-hover:text-primary"
            whileHover={{ x: 6 }}
            transition={cardTransition}
          >
            <ArrowRight aria-hidden="true" size={18} />
          </motion.div>
        </div>

        <div className="mt-9 space-y-3">
          <h3 className="text-xl font-semibold text-foreground">{category.name}</h3>
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {category.description}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-4">
          <p className="text-sm font-medium text-foreground">
            {category.books.toLocaleString('en-US')} books
          </p>
          <span className="text-xs font-semibold uppercase text-primary">Explore</span>
        </div>
      </a>
    </Card>
  )
}

export default CategoryCard
