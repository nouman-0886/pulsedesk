import { createContext, useContext } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export type ThemeContextValue = {
  /** What the user picked (may be "system"). */
  theme: ThemePreference
  /** What is actually on screen right now. */
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemePreference) => void
  toggleTheme: () => void
}

export const THEME_STORAGE_KEY = 'pulsedesk-theme'
export const LEGACY_SETTINGS_KEY = 'pulsedesk-settings'

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>')
  }

  return context
}

export function readStoredTheme(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored
    }

    // Older builds kept the theme inside the settings object.
    const legacy = JSON.parse(localStorage.getItem(LEGACY_SETTINGS_KEY) ?? '{}')
    if (legacy.theme === 'light' || legacy.theme === 'dark' || legacy.theme === 'system') {
      return legacy.theme
    }
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }

  return 'system'
}
