import { ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { featuredBooks } from '../../data/books'
import { Button, Card, Container, Heading, Section, Skeleton } from '../ui'
import BookCard from './BookCard.jsx'

const isLoading = false

function BookCardSkeleton() {
  return (
    <Card
      hover={false}
      padding="none"
      className="min-w-[18rem] overflow-hidden shadow-soft sm:min-w-0"
      aria-label="Loading featured book"
    >
      <div className="p-3">
        <Skeleton className="aspect-[4/5] rounded-[1.35rem]" />
      </div>
      <div className="space-y-4 px-5 pb-5 pt-2">
        <Skeleton variant="text" className="w-24" />
        <Skeleton variant="title" className="w-full" />
        <Skeleton variant="text" className="w-32" />
        <Skeleton variant="text" className="w-44" />
        <div className="flex items-center justify-between">
          <Skeleton variant="title" className="w-20" />
          <Skeleton className="h-9 w-20 rounded-xl" />
        </div>
      </div>
    </Card>
  )
}

function FeaturedBooks() {
  const books = isLoading ? [] : featuredBooks

  return (
    <Section className="overflow-hidden bg-background">
      <Container className="space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Heading variant="h2">Featured Books</Heading>
            <Heading variant="subtitle">
              Discover handpicked titles from bestselling authors around the world.
            </Heading>
          </div>

          <Button as={NavLink} to="/books" variant="outline">
            View All
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>

        <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div className="snap-start" key={`featured-book-skeleton-${index}`}>
                  <BookCardSkeleton />
                </div>
              ))
            : books.map((book) => (
                <div className="snap-start" key={book.id}>
                  <BookCard book={book} />
                </div>
              ))}
        </div>
      </Container>
    </Section>
  )
}

export default FeaturedBooks
