import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import NotFound from '../pages/NotFound.jsx'

async function loadAbout() {
  const page = await import('../pages/About.jsx')

  return { Component: page.default }
}

async function loadAuthors() {
  const page = await import('../pages/Authors.jsx')

  return { Component: page.default }
}

async function loadBookDetails() {
  const page = await import('../pages/BookDetails.jsx')

  return { Component: page.default }
}

async function loadBooks() {
  const page = await import('../pages/Books.jsx')

  return { Component: page.default }
}

async function loadCart() {
  const page = await import('../pages/Cart.jsx')

  return { Component: page.default }
}

async function loadCategories() {
  const page = await import('../pages/Categories.jsx')

  return { Component: page.default }
}

async function loadContact() {
  const page = await import('../pages/Contact.jsx')

  return { Component: page.default }
}

async function loadDesignSystemPage() {
  const page = await import('../pages/DesignSystemPage.jsx')

  return { Component: page.default }
}

async function loadHome() {
  const page = await import('../pages/Home.jsx')

  return { Component: page.default }
}

async function loadWishlist() {
  const page = await import('../pages/Wishlist.jsx')

  return { Component: page.default }
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        lazy: loadHome,
      },
      {
        path: 'books',
        lazy: loadBooks,
      },
      {
        path: 'books/:bookId',
        lazy: loadBookDetails,
      },
      {
        path: 'authors',
        lazy: loadAuthors,
      },
      {
        path: 'categories',
        lazy: loadCategories,
      },
      {
        path: 'wishlist',
        lazy: loadWishlist,
      },
      {
        path: 'cart',
        lazy: loadCart,
      },
      {
        path: 'about',
        lazy: loadAbout,
      },
      {
        path: 'contact',
        lazy: loadContact,
      },
      {
        path: 'design-system',
        lazy: loadDesignSystemPage,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
