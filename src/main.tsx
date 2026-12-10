import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'

import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './index.css'

import { Providers } from './app/providers'
import { router } from './app/router'

// The theme is applied by an inline script in index.html before first paint,
// so there is no light/dark flash while the JavaScript loads.

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>,
)
