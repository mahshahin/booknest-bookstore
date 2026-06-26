import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Button, Container } from '../ui'
import { cn } from '../../utils/cn'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Books', to: '/books' },
  { label: 'Categories', to: '/categories' },
  { label: 'Authors', to: '/authors' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return false
  }

  const storedTheme = window.localStorage.getItem('theme')

  if (storedTheme) {
    return storedTheme === 'dark'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window === 'undefined' ? false : window.scrollY > 16,
  )
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const toggleTheme = () => {
    setIsDark((currentTheme) => !currentTheme)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-navbar transition-all duration-300',
        isScrolled
          ? 'border-b border-border/80 bg-background/85 shadow-navbar backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
      aria-label="Primary navigation"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <NavLink
          className="group inline-flex items-center gap-2 rounded-xl font-semibold text-foreground outline-none transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          to="/"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm shadow-foreground/10">
            B
          </span>
          <span className="text-lg">BookNest</span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground',
                  isActive && 'bg-muted text-foreground',
                )
              }
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-1 md:flex">
          <Button
            variant="ghost"
            size="sm"
            className="size-10 rounded-full px-0"
            aria-label="Search"
          >
            <Search aria-hidden="true" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="size-10 rounded-full px-0"
            aria-label="Wishlist"
          >
            <Heart aria-hidden="true" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="size-10 rounded-full px-0"
            aria-label="Cart"
          >
            <ShoppingBag aria-hidden="true" size={18} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="size-10 rounded-full px-0"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
          >
            {isDark ? (
              <Sun aria-hidden="true" size={18} />
            ) : (
              <Moon aria-hidden="true" size={18} />
            )}
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="size-10 rounded-full px-0 md:hidden"
          aria-expanded={isMenuOpen}
          aria-label="Toggle mobile menu"
          onClick={() => setIsMenuOpen((value) => !value)}
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={18} />
          ) : (
            <Menu aria-hidden="true" size={18} />
          )}
        </Button>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Container className="space-y-4 py-4">
              <nav className="grid gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <NavLink
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                        isActive && 'bg-muted text-foreground',
                      )
                    }
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="grid grid-cols-4 gap-2 border-t border-border pt-4">
                <Button variant="ghost" className="px-0" aria-label="Search">
                  <Search aria-hidden="true" size={18} />
                </Button>
                <Button variant="ghost" className="px-0" aria-label="Wishlist">
                  <Heart aria-hidden="true" size={18} />
                </Button>
                <Button variant="ghost" className="px-0" aria-label="Cart">
                  <ShoppingBag aria-hidden="true" size={18} />
                </Button>
                <Button
                  variant="outline"
                  className="px-0"
                  aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
                  onClick={toggleTheme}
                >
                  {isDark ? (
                    <Sun aria-hidden="true" size={18} />
                  ) : (
                    <Moon aria-hidden="true" size={18} />
                  )}
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
