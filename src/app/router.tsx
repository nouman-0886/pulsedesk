import { createBrowserRouter, Navigate } from 'react-router'
import type { RouteObject } from 'react-router'

import AppLayout from './layout/AppLayout'
import { pageModules } from './routes'
import { PageSkeleton } from '../components/feedback/PageSkeleton'
import { NotFoundPage, RouteErrorPage } from '../components/feedback/StatusScreen'

// Each page is its own chunk. React Router loads it before navigating, so the
// current page stays visible (with a top progress bar) instead of flashing.
const pageRoutes: RouteObject[] = Object.entries(pageModules).map(([path, load]) => ({
  path: path.slice(1),
  lazy: async () => ({ Component: (await load()).default }),
}))

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    errorElement: <RouteErrorPage />,
    hydrateFallbackElement: (
      <div className="p-8">
        <PageSkeleton />
      </div>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      ...pageRoutes,
      { path: '*', Component: NotFoundPage },
    ],
  },
])
