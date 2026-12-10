import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigation } from 'react-router'

import { getPageTitle } from '../navigation'
import { useGlobalShortcuts } from '../../hooks/useGlobalShortcuts'
import { useSurfaceEffects } from '../../hooks/useSurfaceEffects'
import { AmbientBackground } from './AmbientBackground'
import { CommandPalette } from './CommandPalette'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export default function AppLayout() {
  const location = useLocation()
  const navigation = useNavigation()
  const isNavigating = navigation.state === 'loading'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

  const pageTitle = getPageTitle(location.pathname)
  const closeMenu = useCallback(() => setMobileOpen(false), [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useSurfaceEffects()
  useGlobalShortcuts(openPalette)

  useEffect(() => {
    document.title = `${pageTitle} · PulseDesk`
    window.scrollTo({ top: 0 })
  }, [pageTitle])

  // Escape closes the mobile drawer; lock page scroll while it is open.
  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, closeMenu])

  return (
    <div className="relative min-h-dvh text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[90] -translate-y-20 rounded-lg bg-[var(--brand)] px-4 py-2 text-[13px] font-semibold text-[var(--text-inverse)] transition focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Route loading indicator */}
      <div
        role="progressbar"
        aria-label="Loading page"
        aria-hidden={!isNavigating}
        className={`fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-[var(--glow)] via-[var(--brand)] to-[var(--accent)] shadow-[0_0_12px_var(--glow)] transition-[transform,opacity] ${
          isNavigating ? 'scale-x-[0.7] opacity-100 duration-[1200ms]' : 'scale-x-100 opacity-0 duration-300'
        }`}
      />

      <AmbientBackground />

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMenu}
          className="pd-overlay-enter fixed inset-0 z-40 bg-black/40 backdrop-blur-[3px] md:hidden"
        />
      )}

      <Sidebar open={mobileOpen} onClose={closeMenu} />

      <div className="relative z-10 min-h-dvh md:pl-[264px]">
        <Topbar title={pageTitle} onOpenMenu={() => setMobileOpen(true)} onOpenSearch={openPalette} />

        <main id="main-content" className="mx-auto w-full max-w-[1500px] p-4 sm:p-8">
          <div key={location.pathname} className="pd-page-enter">
            <Outlet />
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </div>
  )
}
