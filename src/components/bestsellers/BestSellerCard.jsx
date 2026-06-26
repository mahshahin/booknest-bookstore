import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Badge, Button, Card } from '../ui'

const transition = {
  duration: 0.3,
  ease: 'easeOut',
}

function BestSellerCard({ book, isActive = false }) {
  return (
    <Card
      hover={false}
      padding="none"
      className="group h-full overflow-hidden border-border/70 bg-card/85 shadow-soft backdrop-blur transition-all duration-300 hover:border-primary/50 hover:shadow-glow"
      whileHover={{ y: -10 }}
      animate={{ scale: isActive ? 1 : 0.94, opacity: isActive ? 1 : 0.72 }}
      transition={transition}
    >
      <div className="p-3">
        <div className="relative overflow-hidden rounded-[1.35rem] bg-muted">
          <motion.img
            alt={`${book.title} book cover`}
            className="aspect-[4/5] w-full object-cover"
            decoding="async"
            loading="lazy"
            src={book.cover}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />

          <Badge className="absolute left-3 top-3 bg-background/85 text-foreground shadow-soft backdrop-blur">
            {book.badge}
          </Badge>

          <Button
            className="absolute right-3 top-3 size-10 rounded-full bg-background/85 px-0 shadow-soft backdrop-blur hover:text-danger"
            variant="ghost"
            aria-label={`Add ${book.title} to wishlist`}
          >
            <Heart aria-hidden="true" size={18} />
          </Button>
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5 pt-2">
        <div>
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-foreground">
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">by {book.author}</p>
        </div>

        <div className="flex items-center gap-2" aria-label={`${book.rating} out of 5 stars`}>
          <Star aria-hidden="true" className="fill-accent text-accent" size={16} />
          <span className="text-sm font-medium text-foreground">{book.rating}</span>
        </div>

        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
          {book.description}
        </p>

        <div className="flex items-center justify-between gap-4 pt-1">
          <span className="text-xl font-semibold text-foreground">{book.price}</span>
          <motion.div whileHover={{ scale: 1.03 }} transition={transition}>
            <Button size="sm" aria-label={`Add ${book.title} to cart`}>
              <ShoppingBag aria-hidden="true" size={16} />
              Add
            </Button>
          </motion.div>
        </div>
      </div>
    </Card>
  )
}

export default BestSellerCard
