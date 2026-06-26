import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import About from '../pages/About.jsx'
import Authors from '../pages/Authors.jsx'
import BookDetails from '../pages/BookDetails.jsx'
import Books from '../pages/Books.jsx'
import Cart from '../pages/Cart.jsx'
import Categories from '../pages/Categories.jsx'
import Contact from '../pages/Contact.jsx'
import DesignSystemPage from '../pages/DesignSystemPage.jsx'
import Home from '../pages/Home.jsx'
import NotFound from '../pages/NotFound.jsx'
import Wishlist from '../pages/Wishlist.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'books',
        element: <Books />,
      },
      {
        path: 'books/:bookId',
        element: <BookDetails />,
      },
      {
        path: 'authors',
        element: <Authors />,
      },
      {
        path: 'categories',
        element: <Categories />,
      },
      {
        path: 'wishlist',
        element: <Wishlist />,
      },
      {
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'design-system',
        element: <DesignSystemPage />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
