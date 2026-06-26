import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import BookCard from '../components/books/BookCard.jsx'
import {
  Button,
  Card,
  Container,
  EmptyState,
  Heading,
  SearchInput,
  Section,
  Skeleton,
} from '../components/ui'
import { featuredBooks } from '../data/books'
import { cn } from '../utils/cn'

const booksPerPage = 8

const priceRanges = [
  { label: 'All prices', value: 'all' },
  { label: 'Under $18', value: 'under-18' },
  { label: '$18 - $22', value: '18-22' },
  { label: 'Over $22', value: 'over-22' },
]

const ratingOptions = [
  { label: 'All ratings', value: 'all' },
  { label: '4.5+', value: '4.5' },
  { label: '4.7+', value: '4.7' },
  { label: '4.8+', value: '4.8' },
]

const availabilityOptions = [
  { label: 'All availability', value: 'all' },
  { label: 'In stock', value: 'in-stock' },
  { label: 'Preorder', value: 'preorder' },
]

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price Low → High', value: 'price-low' },
  { label: 'Price High → Low', value: 'price-high' },
  { label: 'Best Rating', value: 'rating' },
]

const extraBooks = [
  {
    id: 'building-a-second-brain',
    title: 'Building a Second Brain',
    author: 'Tiago Forte',
    category: 'Productivity',
    rating: 4.6,
    reviews: 8640,
    price: '$18.40',
    oldPrice: '$28.00',
    badge: 'Popular',
    cover:
      'https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=720&q=80',
    description:
      'A practical system for organizing knowledge, projects, and creative work.',
  },
  {
    id: 'good-strategy-bad-strategy',
    title: 'Good Strategy Bad Strategy',
    author: 'Richard Rumelt',
    category: 'Business',
    rating: 4.7,
    reviews: 7320,
    price: '$23.50',
    oldPrice: '$31.00',
    badge: "Editor's Pick",
    cover:
      'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=720&q=80',
    description:
      'A clear framework for diagnosing challenges and building effective strategy.',
  },
  {
    id: 'a-brief-history-of-time',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science',
    rating: 4.8,
    reviews: 19210,
    price: '$16.80',
    oldPrice: '$24.00',
    badge: 'Classic',
    cover:
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=720&q=80',
    description:
      'A landmark exploration of cosmology, black holes, time, and the universe.',
  },
  {
    id: 'the-design-of-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'Design',
    rating: 4.7,
    reviews: 10550,
    price: '$19.20',
    oldPrice: '$27.00',
    badge: 'Essential',
    cover:
      'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=720&q=80',
    description:
      'A foundational look at usability, product design, and human-centered systems.',
  },
  {
    id: 'the-name-of-the-wind-books',
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    category: 'Fantasy',
    rating: 4.8,
    reviews: 15420,
    price: '$22.95',
    oldPrice: '$34.00',
    badge: 'Best Seller',
    cover:
      'https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=720&q=80',
    description:
      'A beautifully told fantasy about music, magic, memory, and the making of a legend.',
  },
  {
    id: 'quiet-books',
    title: 'Quiet',
    author: 'Susan Cain',
    category: 'Psychology',
    rating: 4.6,
    reviews: 13480,
    price: '$17.90',
    oldPrice: '$26.00',
    badge: 'Staff Pick',
    cover:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=720&q=80',
    description:
      'A thoughtful look at introversion, sensitivity, and the hidden power of quiet people.',
  },
  {
    id: 'zero-to-one-books',
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Startups',
    rating: 4.5,
    reviews: 9980,
    price: '$15.99',
    oldPrice: '$23.00',
    badge: 'New',
    cover:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=720&q=80',
    description:
      'A sharp startup playbook about building original companies and creating new value.',
  },
  {
    id: 'range-books',
    title: 'Range',
    author: 'David Epstein',
    category: 'Self Development',
    rating: 4.7,
    reviews: 11240,
    price: '$21.40',
    oldPrice: '$29.00',
    badge: 'Popular',
    cover:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=720&q=80',
    description:
      'A compelling case for breadth, exploration, and flexible thinking in complex fields.',
  },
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
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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

function Books() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [rating, setRating] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const catalog = useMemo(
    () =>
      [...featuredBooks, ...extraBooks].map((book, index) => ({
        ...book,
        availability: index % 5 === 0 ? 'preorder' : 'in-stock',
        publishedAt: Date.UTC(2026, 5, 1 - index),
      })),
    [],
  )

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedQuery(query.trim().toLowerCase())
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [query])

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 260)

    return () => window.clearTimeout(timeout)
  }, [])

  const categories = useMemo(
    () => ['all', ...new Set(catalog.map((book) => book.category))],
    [catalog],
  )

  const filteredBooks = useMemo(() => {
    const results = catalog.filter((book) => {
      const price = parsePrice(book.price)
      const matchesQuery =
        !debouncedQuery ||
        [book.title, book.author, book.category, book.description]
          .join(' ')
          .toLowerCase()
          .includes(debouncedQuery)
      const matchesCategory = category === 'all' || book.category === category
      const matchesRating = rating === 'all' || book.rating >= Number(rating)
      const matchesAvailability =
        availability === 'all' || book.availability === availability
      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under-18' && price < 18) ||
        (priceRange === '18-22' && price >= 18 && price <= 22) ||
        (priceRange === 'over-22' && price > 22)

      return (
        matchesQuery &&
        matchesCategory &&
        matchesRating &&
        matchesAvailability &&
        matchesPrice
      )
    })

    return [...results].sort((a, b) => {
      if (sortBy === 'price-low') {
        return parsePrice(a.price) - parsePrice(b.price)
      }
      if (sortBy === 'price-high') {
        return parsePrice(b.price) - parsePrice(a.price)
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating
      }

      return b.publishedAt - a.publishedAt
    })
  }, [availability, catalog, category, debouncedQuery, priceRange, rating, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / booksPerPage))
  const currentPage = Math.min(page, totalPages)
  const visibleBooks = filteredBooks.slice(
    (currentPage - 1) * booksPerPage,
    currentPage * booksPerPage,
  )

  const resetFilters = () => {
    setQuery('')
    setDebouncedQuery('')
    setCategory('all')
    setPriceRange('all')
    setRating('all')
    setAvailability('all')
    setSortBy('newest')
    setPage(1)
  }

  const retry = () => {
    setHasError(false)
    setIsLoading(true)
    window.setTimeout(() => setIsLoading(false), 350)
  }

  return (
    <Section className="bg-background">
      <Container className="space-y-10">
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <nav className="text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              <li>Home</li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-foreground">Books</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-3">
            <Heading variant="h1">Books</Heading>
            <Heading variant="subtitle">
              Browse premium picks, best sellers, and thoughtful recommendations
              curated for modern readers.
            </Heading>
          </div>
        </motion.div>

        <Card hover={false} padding="lg" className="space-y-5 shadow-soft">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <SlidersHorizontal aria-hidden="true" size={18} />
            Search and filters
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
            <SearchInput
              id="books-search"
              placeholder="Search by title, author, category..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              rightElement={
                query ? (
                  <button
                    className="rounded-full p-1 transition-colors hover:bg-muted"
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery('')
                      setDebouncedQuery('')
                      setPage(1)
                    }}
                  >
                    <X aria-hidden="true" size={16} />
                  </button>
                ) : null
              }
            />

            <SelectField
              label="Category"
              value={category}
              onChange={(value) => {
                setCategory(value)
                setPage(1)
              }}
              options={categories.map((item) => ({
                label: item === 'all' ? 'All categories' : item,
                value: item,
              }))}
            />

            <SelectField
              label="Sort By"
              value={sortBy}
              onChange={(value) => {
                setSortBy(value)
                setPage(1)
              }}
              options={sortOptions}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <SelectField
              label="Price Range"
              value={priceRange}
              onChange={(value) => {
                setPriceRange(value)
                setPage(1)
              }}
              options={priceRanges}
            />
            <SelectField
              label="Rating"
              value={rating}
              onChange={(value) => {
                setRating(value)
                setPage(1)
              }}
              options={ratingOptions}
            />
            <SelectField
              label="Availability"
              value={availability}
              onChange={(value) => {
                setAvailability(value)
                setPage(1)
              }}
              options={availabilityOptions}
            />
          </div>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing{' '}
            <span className="font-medium text-foreground">{filteredBooks.length}</span>{' '}
            books
          </p>
          <Button variant="ghost" onClick={resetFilters}>
            Reset filters
          </Button>
        </div>

        {hasError ? (
          <EmptyState
            icon={<AlertCircle aria-hidden="true" size={22} />}
            title="Something went wrong"
            description="We could not load the books right now. Please try again."
            action={<Button onClick={retry}>Retry</Button>}
          />
        ) : isLoading ? (
          <BookGridSkeleton />
        ) : visibleBooks.length ? (
          <AnimatePresence mode="popLayout">
            <motion.div
              className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {visibleBooks.map((book) => (
                <BookCard book={book} key={book.id} />
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <EmptyState
            icon={<BookOpen aria-hidden="true" size={22} />}
            title="No books found."
            description="Try adjusting your search or filters to discover more books."
            action={<Button onClick={resetFilters}>Clear filters</Button>}
          />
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
                  whileHover={{ y: -2 }}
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
  )
}

export default Books
