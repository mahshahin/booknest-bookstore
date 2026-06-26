import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { bestSellers } from '../../data/bestsellers'
import { Button, Container, Heading, Section } from '../ui'
import BestSellerCard from './BestSellerCard.jsx'

const autoplayDelay = 4000

function wrapIndex(index, length) {
  return ((index % length) + length) % length
}

function getVisibleCount() {
  if (typeof window === 'undefined') {
    return 4
  }

  if (window.matchMedia('(min-width: 1024px)').matches) {
    return 4
  }

  if (window.matchMedia('(min-width: 640px)').matches) {
    return 2
  }

  return 1
}

function BestSellersCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(getVisibleCount)
  const [isPaused, setIsPaused] = useState(false)
  const lastWheelAt = useRef(0)

  const goTo = useCallback((index) => {
    setActiveIndex(wrapIndex(index, bestSellers.length))
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current + 1, bestSellers.length))
  }, [])

  const goPrevious = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current - 1, bestSellers.length))
  }, [])

  const visibleBooks = useMemo(() => {
    const activeSlot = Math.floor(visibleCount / 2)

    return Array.from({ length: visibleCount }, (_, slot) => {
      const sourceIndex = wrapIndex(activeIndex + slot - activeSlot, bestSellers.length)

      return {
        book: bestSellers[sourceIndex],
        sourceIndex,
        isActive: slot === activeSlot,
      }
    })
  }, [activeIndex, visibleCount])

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount())

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    const autoplay = window.setInterval(goNext, autoplayDelay)

    return () => window.clearInterval(autoplay)
  }, [goNext, isPaused])

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -60 || info.velocity.x < -300) {
      goNext()
    }

    if (info.offset.x > 60 || info.velocity.x > 300) {
      goPrevious()
    }
  }

  const handleWheel = (event) => {
    const now = Date.now()

    if (now - lastWheelAt.current < 650) {
      return
    }

    if (Math.abs(event.deltaX) < 20 && Math.abs(event.deltaY) < 20) {
      return
    }

    lastWheelAt.current = now

    if (event.deltaX > 0 || event.deltaY > 0) {
      goNext()
    } else {
      goPrevious()
    }
  }

  return (
    <Section className="overflow-hidden bg-background">
      <Container className="space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Heading variant="h2">Best Sellers</Heading>
            <Heading variant="subtitle">The most loved books by our readers.</Heading>
          </div>

          <Button as={NavLink} to="/books" variant="outline">
            View All
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>

        <div
          className="space-y-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onWheel={handleWheel}
        >
          <div className="flex items-center gap-3">
            <Button
              className="size-10 rounded-full px-0"
              variant="outline"
              aria-label="Previous best seller"
              onClick={goPrevious}
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </Button>
            <Button
              className="size-10 rounded-full px-0"
              variant="outline"
              aria-label="Next best seller"
              onClick={goNext}
            >
              <ArrowRight aria-hidden="true" size={18} />
            </Button>
          </div>

          <motion.div
            className="cursor-grab overflow-hidden active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            role="region"
            aria-label="Best sellers carousel"
          >
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {visibleBooks.map(({ book, sourceIndex, isActive }) => (
                  <motion.div
                    className="min-w-0"
                    key={`${book.id}-${sourceIndex}`}
                    layout
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -32 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <BestSellerCard book={book} isActive={isActive} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="flex justify-center gap-2" aria-label="Best sellers pagination">
            {bestSellers.map((book, index) => (
              <button
                className="group rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                key={book.id}
                type="button"
                aria-label={`Show ${book.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => goTo(index)}
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-7 bg-primary'
                      : 'w-2 bg-muted-foreground/35 group-hover:bg-primary/70'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}

export default BestSellersCarousel
