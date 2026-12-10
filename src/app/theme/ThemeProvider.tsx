import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'

import {
  THEME_STORAGE_KEY,
  ThemeContext,
  readStoredTheme,
} from './theme-context'
import type { ResolvedTheme, ThemePreference } from './theme-context'

const darkQuery = '(prefers-color-scheme: dark)'

function subscribeToSystemTheme(callback: () => void) {
  const media = window.matchMedia(darkQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function getSystemPrefersDark() {
  return window.matchMedia(darkQuery).matches
}

/** Briefly enable colour transitions so theme switches cross-fade. */
function withThemeTransition(apply: () => void) {
  const root = document.documentElement
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion) {
    apply()
    return
  }

  root.classList.add('theme-transition')
  apply()
  window.setTimeout(() => root.classList.remove('theme-transition'), 360)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreference>(readStoredTheme)
  const systemPrefersDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemPrefersDark,
    () => false,
  )

  const resolvedTheme: ResolvedTheme =
    theme === 'dark' || (theme === 'system' && systemPrefersDark) ? 'dark' : 'light'

  // Keep <html data-theme> and the mobile browser chrome colour in sync.
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', resolvedTheme)

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', resolvedTheme === 'dark' ? '#070d0b' : '#edf1ec')
  }, [resolvedTheme])

  const setTheme = useCallback((next: ThemePreference) => {
    withThemeTransition(() => setThemeState(next))

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage failures; the theme still applies for this session.
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [resolvedTheme, setTheme])

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
