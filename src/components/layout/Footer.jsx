import { NavLink } from 'react-router-dom'
import { Container } from '../ui'

const footerLinks = [
  { label: 'Books', to: '/books' },
  { label: 'Categories', to: '/categories' },
  { label: 'Authors', to: '/authors' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    <footer className="border-t border-border bg-background" aria-label="Site footer">
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <NavLink className="inline-flex items-center gap-2 font-semibold" to="/">
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
              B
            </span>
            BookNest
          </NavLink>
          <p className="text-sm text-muted-foreground">
            Curated books for curious readers.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <NavLink
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </Container>
    </footer>
  )
}

export default Footer
