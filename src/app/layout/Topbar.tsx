import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Bell, CheckCheck, Menu, Monitor, Moon, Search, Sun } from 'lucide-react'

import { useTheme } from '../theme/theme-context'
import type { ThemePreference } from '../theme/theme-context'

type TopbarProps = {
  title: string
  onOpenMenu: () => void
  onOpenSearch: () => void
}

const initialNotifications = [
  { id: 1, title: 'SLA breach risk on TK-2048', detail: 'Payment charged twice, 4 min left', to: '/tickets', tone: 'danger' },
  { id: 2, title: 'Olivia Parker replied', detail: 'Inbox · Email', to: '/inbox', tone: 'brand' },
  { id: 3, title: 'Weekly report is ready', detail: 'Reports · CSV export available', to: '/reports', tone: 'muted' },
] as const

const themeOptions: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  return ref
}

const iconButton =
  'relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--text-secondary)] shadow-[var(--shadow-sm)] transition hover:-translate-y-px hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:translate-y-0'

export function Topbar({ title, onOpenMenu, onOpenSearch }: TopbarProps) {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [themeOpen, setThemeOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState<readonly (typeof initialNotifications)[number][]>(initialNotifications)
  const [unread, setUnread] = useState(true)

  const themeRef = useDismiss(themeOpen, () => setThemeOpen(false))
  const notificationsRef = useDismiss(notificationsOpen, () => setNotificationsOpen(false))

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  const ThemeIcon = resolvedTheme === 'dark' ? Moon : Sun

  return (
    <header className="pd-glass sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-[var(--border)] px-4 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          aria-controls="app-sidebar"
          className={`${iconButton} md:hidden`}
        >
          <Menu size={18} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium text-[var(--text-muted)]">
            Acme Workspace <span className="mx-1 opacity-60">/</span>
          </p>
          <h1 className="truncate text-[16px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        {/* Search / command palette trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden h-9 w-[240px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-3 text-left text-[13px] text-[var(--text-muted)] shadow-[var(--shadow-sm)] transition hover:border-[var(--border-strong)] lg:flex"
        >
          <Search size={15} />
          <span className="flex-1">Search or jump to…</span>
          <kbd className="pd-kbd">{isMac ? '⌘' : 'Ctrl'} K</kbd>
        </button>
        <button type="button" onClick={onOpenSearch} aria-label="Search" className={`${iconButton} lg:hidden`}>
          <Search size={17} />
        </button>

        {/* Theme menu */}
        <div ref={themeRef} className="relative">
          <button
            type="button"
            onClick={() => setThemeOpen((open) => !open)}
            aria-label="Change theme"
            aria-expanded={themeOpen}
            className={iconButton}
          >
            <ThemeIcon key={resolvedTheme} size={17} className="pd-fade-in" />
          </button>

          {themeOpen && (
            <div
              role="menu"
              className="pd-panel-enter pd-glass absolute right-0 top-11 w-40 rounded-xl border border-[var(--border)] p-1.5 shadow-[var(--shadow-lg)]"
            >
              {themeOptions.map((option) => {
                const Icon = option.icon
                const selected = theme === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => {
                      setTheme(option.value)
                      setThemeOpen(false)
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition ${
                      selected
                        ? 'bg-[var(--brand-soft)] font-semibold text-[var(--brand)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon size={15} />
                    {option.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((open) => !open)
              setUnread(false)
            }}
            aria-label={unread ? 'Notifications (unread)' : 'Notifications'}
            aria-expanded={notificationsOpen}
            className={iconButton}
          >
            <Bell size={17} />
            {unread && notifications.length > 0 && (
              <span className="pd-status-pulse absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
            )}
          </button>

          {notificationsOpen && (
            <div className="pd-panel-enter pd-glass absolute right-0 top-11 w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-lg)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <p className="text-[14px] font-semibold">Notifications</p>
                <button
                  type="button"
                  onClick={() => setNotifications([])}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--brand)] hover:underline disabled:no-underline"
                  disabled={!notifications.length}
                >
                  <CheckCheck size={14} />
                  Clear all
                </button>
              </div>

              {notifications.length ? (
                <ul className="max-h-80 overflow-y-auto p-1.5">
                  {notifications.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={() => setNotificationsOpen(false)}
                        className="flex gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[var(--surface-muted)]"
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            item.tone === 'danger'
                              ? 'bg-[var(--danger)]'
                              : item.tone === 'brand'
                                ? 'bg-[var(--brand)]'
                                : 'bg-[var(--text-muted)]'
                          }`}
                        />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-medium text-[var(--text-primary)]">{item.title}</span>
                          <span className="mt-0.5 block text-[12px] text-[var(--text-muted)]">{item.detail}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-8 text-center text-[13px] text-[var(--text-muted)]">You're all caught up 🎉</p>
              )}
            </div>
          )}
        </div>

        <span className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

        <Link
          to="/settings"
          title="Jordan Davis · Settings"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[color-mix(in_oklab,var(--brand)_55%,black)] text-[12px] font-bold text-[var(--text-inverse)] shadow-[var(--shadow-md)] ring-2 ring-[var(--surface)] transition hover:scale-105"
        >
          JD
        </Link>
      </div>
    </header>
  )
}
