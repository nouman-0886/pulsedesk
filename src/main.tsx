
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'

import { Providers } from './app/providers'
import { router } from './app/router'
import './index.css'

// Restore saved theme before React renders
function initializeTheme() {
  try {
    const stored = localStorage.getItem('pulsedesk-settings')

    if (!stored) return

    const preferences = JSON.parse(stored)
    const theme = preferences.theme

    const shouldUseDark =
      theme === 'dark' ||
      (theme === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)

    document.documentElement.setAttribute(
      'data-theme',
      shouldUseDark ? 'dark' : 'light',
    )
  } catch {
    document.documentElement.setAttribute('data-theme', 'light')
  }
}

initializeTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>,
)
