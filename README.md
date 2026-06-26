# BookNest

BookNest is a premium React bookstore interface built as a portfolio-quality ecommerce frontend. It focuses on polished UI architecture, reusable design-system components, responsive catalog browsing, accessible interactions, and production-minded performance patterns.

## Features

- Premium homepage with sticky navbar, animated hero, featured books, categories, and best sellers carousel
- Production-style books catalog at `/books`
- Live debounced search, advanced filters, sorting, pagination, loading, empty, and error states
- Reusable UI system: buttons, cards, inputs, headings, sections, skeletons, badges, tags, containers, and empty states
- Light and dark theme support through Tailwind CSS v4 design tokens
- Route-level code splitting and lazy image loading
- SEO metadata with React Helmet Async, Open Graph, Twitter cards, and structured website metadata
- Responsive layouts tuned for mobile, tablet, laptop, and desktop breakpoints

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4
- React Router v7
- Framer Motion
- React Helmet Async
- Axios
- Lucide React

## Folder Structure

```text
src/
  app/                  App provider shell
  assets/               Images, icons, and fonts
  components/
    bestsellers/         Best sellers carousel components
    books/               Book card and featured books components
    categories/          Category section components
    common/              Shared cross-cutting components
    layout/              Navbar, footer, page shells
    ui/                  Design-system primitives
  data/                  Static demo catalog data
  hooks/                 Reusable React hooks
  layouts/               Route layouts
  pages/                 Route-level pages
  routes/                Router configuration
  styles/                Global styles and design tokens
  utils/                 Shared utility helpers
```

## Installation

```bash
npm install
npm run dev
```

The development server runs with Vite. Open the local URL printed in the terminal.

## Scripts

```bash
npm run dev      # Start local development
npm run build    # Build production assets
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Screenshots

Add screenshots before publishing the portfolio case study:

- `docs/screenshots/home-desktop.png`
- `docs/screenshots/books-desktop.png`
- `docs/screenshots/books-mobile.png`
- `docs/screenshots/dark-mode.png`

## Deployment

1. Run `npm run build`.
2. Deploy the generated `dist/` directory to a static hosting provider.
3. Configure SPA fallback routing so all paths serve `index.html`.

Recommended hosts: Vercel, Netlify, Cloudflare Pages, or GitHub Pages with SPA fallback handling.

## Future Improvements

- Connect the catalog to a real API
- Add persistent cart and wishlist state
- Build book details, author profile, and checkout flows
- Add user authentication and saved reading lists
- Add automated UI tests for catalog filtering and pagination
