import { motion } from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import heroImage from '../assets/images/hero.png'
import BestSellersCarousel from '../components/bestsellers/BestSellersCarousel.jsx'
import FeaturedBooks from '../components/books/FeaturedBooks.jsx'
import CategoriesSection from '../components/categories/CategoriesSection.jsx'
import SEO from '../components/common/SEO.jsx'
import { Button, Container, Heading, Section } from '../components/ui'

function Home() {
  return (
    <>
      <SEO
        title="Premium Online Bookstore"
        description="Discover curated books, bestselling authors, featured picks, categories, and best sellers at BookNest."
        path="/"
      />
      <Section
        spacing="none"
        className="relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden bg-background"
      >
        <div className="absolute inset-0 -z-10 bg-[var(--gradient-hero)]" />
        <motion.div
          className="absolute left-[6%] top-24 -z-10 h-24 w-24 rounded-[2rem] border border-border bg-surface/70 shadow-lg shadow-foreground/5"
          animate={{ y: [0, 16, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-16 right-[8%] -z-10 h-32 w-32 rounded-[2.5rem] border border-border bg-primary/5"
          animate={{ y: [0, -18, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <Container className="grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1fr_0.9fr] lg:py-20">
          <motion.div
            className="max-w-3xl space-y-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-sm font-medium text-muted-foreground shadow-sm shadow-foreground/5 backdrop-blur">
              <BookOpen aria-hidden="true" size={16} />
              Curated books for curious minds
            </div>

            <div className="space-y-5">
              <Heading
                variant="h1"
                className="max-w-4xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
              >
                Discover Your Next Great Read
              </Heading>
              <Heading variant="subtitle" className="max-w-2xl text-lg leading-8 sm:text-xl">
                Explore thoughtfully selected books, timeless authors, and fresh
                recommendations in a refined reading experience built for modern
                book lovers.
              </Heading>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button as={NavLink} to="/books" size="lg">
                Browse books
                <ArrowRight aria-hidden="true" size={18} />
              </Button>
              <Button as={NavLink} to="/categories" variant="outline" size="lg">
                Explore categories
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          >
            <div className="absolute inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-3xl" />
            <motion.div
              className="overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-foreground/10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                className="aspect-[4/3] w-full rounded-[1.4rem] object-cover"
                src={heroImage}
                alt="A curated collection of books for BookNest readers"
              />
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      <FeaturedBooks />
      <CategoriesSection />
      <BestSellersCarousel />
    </>
  )
}

export default Home
