import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import BookCard from '../components/books/BookCard.jsx'
import SEO from '../components/common/SEO.jsx'
import {
  Button,
  Card,
  Container,
  EmptyState,
  Heading,
  Section,
  Skeleton,
} from '../components/ui'
import { catalogBooks } from '../data/books'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { cn } from '../utils/cn'

const booksPerPage = 8
const maxCatalogPrice = 35

const availabilityOptions = [
  { label: 'All availability', value: 'all' },
  { label: 'In stock', value: 'in-stock' },
  { label: 'Preorder', value: 'preorder' },
  { label: 'Out of stock', value: 'out-of-stock' },
]

const ratingOptions = [
  { label: 'Any rating', value: '0' },
  { label: '4.5 and up', value: '4.5' },
  { label: '4.7 and up', value: '4.7' },
  { label: '4.8 and up', value: '4.8' },
]

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Popular', value: 'popular' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Price Low to High', value: 'price-low' },
  { label: 'Price High to Low', value: 'price-high' },
]

function parsePrice(price) {
  return Number(price.replace(/[^0-9.]/g, ''))
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="space-y-2">
      <span className="block text-sm font-medium text-foreground">{label}</span>
      <select
        className="h-11 w-full rounded-xl border border-input bg-surface px-3 text-sm text-foreground shadow-sm outline-none transition-all hover:border-border-strong focus:border-ring focus:ring-4 focus:ring-ring/15"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function BookGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: booksPerPage }).map((_, index) => (
        <Card
          aria-label="Loading book"
          className="overflow-hidden shadow-soft"
          hover={false}
          key={`book-skeleton-${index}`}
          padding="none"
        >
          <div className="p-3">
            <Skeleton className="aspect-[4/5] rounded-[1.35rem]" />
          </div>
          <div className="space-y-4 px-5 pb-5 pt-2">
            <Skeleton variant="text" className="w-24" />
            <Skeleton variant="title" />
            <Skeleton variant="text" className="w-32" />
            <Skeleton variant="text" className="w-44" />
            <div className="flex items-center justify-between">
              <Skeleton variant="title" className="w-20" />
              <Skeleton className="h-9 w-20 rounded-xl" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function BooksEmptyState({ onReset }) {
  return (
    <EmptyState
      className="bg-[radial-gradient(circle_at_top,var(--color-glow),transparent_38%),linear-gradient(135deg,var(--color-surface),var(--color-card))]"
      icon={
        <div className="relative">
          <BookOpen aria-hidden="true" size={24} />
          <Sparkles
            aria-hidden="true"
            className="absolute -right-3 -top-3 text-primary"
            size={14}
          />
        </div>
      }
      title="No books found."
      description="Try a different search, loosen your filters, or reset the catalog to see every title again."
      action={<Button onClick={onReset}>Reset filters</Button>}
    />
  )
}

function Books() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice)
  const [minimumRating, setMinimumRating] = useState('0')
  const [availability, setAvailability] = useState('all')
  const [language, setLanguage] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const debouncedQuery = useDebouncedValue(query.trim().toLowerCase(), 300)

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 300)

    return () => window.clearTimeout(timeout)
  }, [])

  const categoryOptions = useMemo(
    () => ['all', ...new Set(catalogBooks.map((book) => book.category))],
    [],
  )

  const languageOptions = useMemo(
    () => ['all', ...new Set(catalogBooks.map((book) => book.language))],
    [],
  )

  const filteredBooks = useMemo(() => {
    const results = catalogBooks.filter((book) => {
      const searchable = [book.title, book.author, book.category, book.description]
        .join(' ')
        .toLowerCase()

      return (
        (!debouncedQuery || searchable.includes(debouncedQuery)) &&
        (category === 'all' || book.category === category) &&
        parsePrice(book.price) <= maxPrice &&
        book.rating >= Number(minimumRating) &&
        (availability === 'all' || book.availability === availability) &&
        (language === 'all' || book.language === language)
      )
    })

    return [...results].sort((a, b) => {
      if (sortBy === 'popular') {
        return b.popularity - a.popularity
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating
      }
      if (sortBy === 'price-low') {
        return parsePrice(a.price) - parsePrice(b.price)
      }
      if (sortBy === 'price-high') {
        return parsePrice(b.price) - parsePrice(a.price)
      }

      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })
  }, [
    availability,
    category,
    debouncedQuery,
    language,
    maxPrice,
    minimumRating,
    sortBy,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / booksPerPage))
  const currentPage = Math.min(page, totalPages)
  const visibleBooks = filteredBooks.slice(
    (currentPage - 1) * booksPerPage,
    currentPage * booksPerPage,
  )

  const updateFilter = (callback) => {
    callback()
    setPage(1)
  }

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
    setMaxPrice(maxCatalogPrice)
    setMinimumRating('0')
    setAvailability('all')
    setLanguage('all')
    setSortBy('newest')
    setPage(1)
  }

  const retry = () => {
    setHasError(false)
    setIsLoading(true)
    window.setTimeout(() => setIsLoading(false), 350)
  }

  return (
    <div className="bg-background">
      <SEO
        title="Books"
        description="Explore BookNest's premium catalog with live search, advanced filters, curated book cards, and responsive browsing."
        path="/books"
      />
      <Section
        spacing="none"
        className="relative isolate overflow-hidden border-b border-border"
      >
        <div className="absolute inset-0 -z-10 bg-[var(--gradient-hero)]" />
        <motion.div
          className="absolute left-[8%] top-20 -z-10 size-24 rounded-[2rem] border border-border bg-surface/60 shadow-soft backdrop-blur"
          animate={{ y: [0, 14, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-12 right-[10%] -z-10 size-32 rounded-full bg-primary/10 blur-2xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        <Container className="py-16 sm:py-20 lg:py-24">
          <motion.div
            className="max-w-4xl space-y-6"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
              <ol className="flex items-center gap-2">
                <li>Home</li>
                <li aria-hidden="true">/</li>
                <li className="font-medium text-foreground">Books</li>
              </ol>
            </nav>

            <div className="space-y-4">
              <Heading
                variant="h1"
                className="max-w-3xl text-5xl leading-[1.05] sm:text-6xl"
              >
                Explore Our Library
              </Heading>
              <Heading variant="subtitle" className="max-w-2xl text-lg sm:text-xl">
                Browse thousands of carefully curated books from bestselling
                authors around the world.
              </Heading>
            </div>
          </motion.div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          <Card
            hover={false}
            padding="lg"
            className="sticky top-20 z-30 space-y-5 border-border/80 bg-background/85 shadow-navbar backdrop-blur-xl"
          >
            <label className="sr-only" htmlFor="books-search">
              Search books
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={19}
              />
              <input
                id="books-search"
                className="h-14 w-full rounded-2xl border border-input bg-surface px-12 text-base text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-4 focus:ring-ring/15"
                placeholder="Search by title, author, genre, or idea..."
                value={query}
                onChange={(event) =>
                  updateFilter(() => setQuery(event.target.value))
                }
              />
              <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
                <kbd className="hidden rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
                  /
                </kbd>
                {query ? (
                  <button
                    className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    type="button"
                    aria-label="Clear search"
                    onClick={() => updateFilter(() => setQuery(''))}
                  >
                    <X aria-hidden="true" size={17} />
                  </button>
                ) : null}
              </div>
            </div>
          </Card>

          <Card hover={false} padding="lg" className="space-y-6 shadow-soft">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <SlidersHorizontal aria-hidden="true" size={18} />
                Advanced Filters
              </div>
              <Button variant="ghost" onClick={resetFilters}>
                Reset filters
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <SelectField
                label="Categories"
                value={category}
                onChange={(value) => updateFilter(() => setCategory(value))}
                options={categoryOptions.map((item) => ({
                  label: item === 'all' ? 'All categories' : item,
                  value: item,
                }))}
              />
              <SelectField
                label="Minimum Rating"
                value={minimumRating}
                onChange={(value) => updateFilter(() => setMinimumRating(value))}
                options={ratingOptions}
              />
              <SelectField
                label="Availability"
                value={availability}
                onChange={(value) => updateFilter(() => setAvailability(value))}
                options={availabilityOptions}
              />
              <SelectField
                label="Language"
                value={language}
                onChange={(value) => updateFilter(() => setLanguage(value))}
                options={languageOptions.map((item) => ({
                  label: item === 'all' ? 'All languages' : item,
                  value: item,
                }))}
              />
              <SelectField
                label="Sort"
                value={sortBy}
                onChange={(value) => updateFilter(() => setSortBy(value))}
                options={sortOptions}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-foreground" htmlFor="price-slider">
                  Price Slider
                </label>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Up to ${maxPrice}
                </span>
              </div>
              <input
                id="price-slider"
                className="h-2 w-full cursor-pointer accent-primary"
                type="range"
                min="10"
                max={maxCatalogPrice}
                step="1"
                value={maxPrice}
                onChange={(event) =>
                  updateFilter(() => setMaxPrice(Number(event.target.value)))
                }
              />
            </div>
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{' '}
              <span className="font-medium text-foreground">{filteredBooks.length}</span>{' '}
              books
            </p>
            <p className="text-sm text-muted-foreground">
              Page <span className="font-medium text-foreground">{currentPage}</span> of{' '}
              <span className="font-medium text-foreground">{totalPages}</span>
            </p>
          </div>

          {hasError ? (
            <EmptyState
              icon={<AlertCircle aria-hidden="true" size={22} />}
              title="We could not load the library"
              description="Something interrupted the catalog. Try again and we will reload the shelves."
              action={<Button onClick={retry}>Retry</Button>}
            />
          ) : isLoading ? (
            <BookGridSkeleton />
          ) : visibleBooks.length ? (
            <motion.div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.045 },
                },
              }}
            >
              <AnimatePresence mode="popLayout">
                {visibleBooks.map((book) => (
                  <motion.div
                    key={book.id}
                    layout
                    variants={{
                      hidden: { opacity: 0, y: 18, scale: 0.98 },
                      visible: { opacity: 1, y: 0, scale: 1 },
                    }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    <BookCard book={book} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <BooksEmptyState onReset={resetFilters} />
          )}

          {!hasError && !isLoading && filteredBooks.length ? (
            <nav
              className="flex flex-wrap items-center justify-center gap-2"
              aria-label="Books pagination"
            >
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                <ChevronLeft aria-hidden="true" size={16} />
                Previous
              </Button>

              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNumber = index + 1

                return (
                  <motion.button
                    className={cn(
                      'flex size-10 items-center justify-center rounded-xl border text-sm font-medium transition-all',
                      pageNumber === currentPage
                        ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                        : 'border-border bg-surface text-foreground hover:bg-muted',
                    )}
                    key={pageNumber}
                    type="button"
                    aria-current={pageNumber === currentPage ? 'page' : undefined}
                    onClick={() => setPage(pageNumber)}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    {pageNumber}
                  </motion.button>
                )
              })}

              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              >
                Next
                <ChevronRight aria-hidden="true" size={16} />
              </Button>
            </nav>
          ) : null}
        </Container>
      </Section>
    </div>
  )
}

export default Books
