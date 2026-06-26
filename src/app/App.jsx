import { Suspense } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { RouterProvider } from 'react-router-dom'
import { LoadingSpinner } from '../components/ui'
import { router } from '../routes/router.jsx'

function App() {
  return (
    <HelmetProvider>
      <Suspense
        fallback={
          <div className="flex min-h-dvh items-center justify-center bg-background text-primary">
            <LoadingSpinner size="lg" />
          </div>
        }
      >
        <RouterProvider router={router} />
      </Suspense>
    </HelmetProvider>
  )
}

export default App
