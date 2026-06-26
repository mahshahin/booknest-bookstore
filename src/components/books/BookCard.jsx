import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react'
import { Badge, Button, Card } from '../ui'

const cardTransition = {
  duration: 0.28,
  ease: 'easeOut',
}

function formatReviews(reviews) {
  return new Intl.NumberFormat('en-US').format(reviews)
}

function BookCard({ book }) {
  return (
    <Card
      hover={false}
      padding="none"
      className="group min-w-[18rem] overflow-hidden border-border/70 bg-card/95 shadow-soft backdrop-blur transition-shadow duration-300 hover:shadow-elevated sm:min-w-0"
      whileHover={{ y: -8 }}
      transition={cardTransition}
    >
      <div className="p-3">
        <div className="relative overflow-hidden rounded-[1.35rem] bg-muted">
          <motion.img
            alt={`${book.title} book cover`}
            className="aspect-[4/5] w-full object-cover"
            loading="lazy"
            decoding="async"
            src={book.cover}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />

          <motion.div
            className="absolute left-3 top-3"
            initial={{ opacity: 0.85 }}
            whileHover={{ opacity: 1 }}
            transition={cardTransition}
          >
            <Badge className="bg-background/85 text-foreground shadow-soft backdrop-blur">
              {book.badge}
            </Badge>
          </motion.div>

          <Button
            className="absolute right-3 top-3 size-10 rounded-full bg-background/85 px-0 shadow-soft backdrop-blur hover:text-danger"
            variant="ghost"
            aria-label={`Add ${book.title} to wishlist`}
          >
            <Heart aria-hidden="true" size={18} />
          </Button>

          <Button
            className="absolute bottom-3 left-3 h-9 translate-y-2 rounded-full bg-background/85 px-3 opacity-0 shadow-soft backdrop-blur transition-all duration-300 hover:bg-background group-hover:translate-y-0 group-hover:opacity-100"
            variant="ghost"
            aria-label={`Quick view ${book.title}`}
          >
            <Eye aria-hidden="true" size={16} />
            Quick View
          </Button>
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5 pt-2">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase text-primary">{book.category}</p>
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-foreground">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground">by {book.author}</p>
        </div>

        <div className="flex items-center gap-2" aria-label={`${book.rating} out of 5 stars`}>
          <div className="flex text-accent">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                aria-hidden="true"
                className={index < Math.round(book.rating) ? 'fill-accent' : ''}
                key={`${book.id}-star-${index}`}
                size={15}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">{book.rating}</span>
          <span className="text-sm text-muted-foreground">
            ({formatReviews(book.reviews)})
          </span>
        </div>

        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
          {book.description}
        </p>

        <div className="flex items-center justify-between gap-4 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-semibold text-foreground">{book.price}</span>
            <span className="text-sm text-muted-foreground line-through">{book.oldPrice}</span>
          </div>

          <motion.div
            className="translate-y-1 opacity-100 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:opacity-0"
            whileHover={{ scale: 1.03 }}
            transition={cardTransition}
          >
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

export default BookCard
