import { ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { categories } from '../../data/categories'
import { Button, Container, Heading, Section } from '../ui'
import CategoryCard from './CategoryCard.jsx'

function CategoriesSection() {
  return (
    <Section className="overflow-hidden bg-background">
      <Container className="space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Heading variant="h2">Browse by Categories</Heading>
            <Heading variant="subtitle">
              Discover books across every genre, from programming and business to
              fantasy and self-development.
            </Heading>
          </div>

          <Button as={NavLink} to="/categories" variant="outline">
            View All
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>

        <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {categories.map((category) => (
            <div className="snap-start" key={category.id}>
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default CategoriesSection
