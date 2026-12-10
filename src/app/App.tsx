
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  CreditCard,
  Headset,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  Settings,
  Ticket,
  Users,
  X,
} from 'lucide-react'

const sections = [
  {
    label: 'WORKSPACE',
    items: [
      { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
      { label: 'Inbox', path: '/inbox', icon: Inbox, count: '12' },
      { label: 'Tickets', path: '/tickets', icon: Ticket },
      { label: 'Customers', path: '/customers', icon: Users },
    ],
  },
  {
    label: 'INSIGHTS',
    items: [
      { label: 'Team', path: '/team', icon: Activity },
      { label: 'AI Copilot', path: '/copilot', icon: Headset },
      { label: 'Reports', path: '/reports', icon: BarChart3 },
    ],
  },
]

const accountItems = [
  { label: 'Settings', path: '/settings', icon: Settings },
  { label: 'Billing', path: '/billing', icon: CreditCard },
]

const pageTitles: Record<string, string> = {
  '/dashboard': 'Overview',
  '/inbox': 'Inbox',
  '/tickets': 'Tickets',
  '/customers': 'Customers',
  '/team': 'Team',
  '/copilot': 'AI Copilot',
  '/reports': 'Reports',
  '/settings': 'Settings',
  '/billing': 'Billing',
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const pageTitle = pageTitles[location.pathname] ?? 'Page not found'

  const closeMenu = () => setMobileOpen(false)

  // Close the mobile sidebar when Escape is pressed.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Prevent background scrolling while the mobile sidebar is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `group relative flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
    }`

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-300">

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={closeMenu}
          className="pd-overlay-enter fixed inset-0 z-40 bg-black/40 backdrop-blur-[3px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col
          border-r border-[var(--border)] bg-[var(--surface)]
          transition-transform duration-300
          md:translate-x-0
          ${
            mobileOpen
              ? 'translate-x-0'
              : '-translate-x-full'
          }
        `}
      >
        {/* Brand */}
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] px-5">
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand)] text-white shadow-sm transition-transform duration-200 group-hover:rotate-[-5deg]">
              <Activity size={19} strokeWidth={2.1} />
            </div>

            <div>
              <span className="block text-[17px] font-bold tracking-[-0.8px] text-[var(--text-primary)]">
                PulseDesk
              </span>
              <span className="mt-[-2px] block text-[9px] font-medium uppercase tracking-[1.5px] text-[var(--text-muted)]">
                Support workspace
              </span>
            </div>
          </NavLink>

          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace */}
        <div className="px-4 pt-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-3 shadow-[var(--shadow-sm)]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-sm font-bold text-[var(--brand)]">
                A
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  Acme Workspace
                </p>
                <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                  Professional plan
                </p>
              </div>

              <ChevronDown
                size={15}
                className="shrink-0 text-[var(--text-muted)]"
              />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-7">
          {sections.map((section) => (
            <div key={section.label} className="mb-8">
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-[var(--text-muted)]">
                {section.label}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeMenu}
                      className={navClass}
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[var(--accent)]" />
                          )}

                          <Icon
                            size={17}
                            strokeWidth={isActive ? 2 : 1.8}
                            className={
                              isActive
                                ? 'text-[var(--brand)]'
                                : 'text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]'
                            }
                          />

                          <span className="flex-1">
                            {item.label}
                          </span>

                          {item.count && (
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                isActive
                                  ? 'bg-[var(--surface)] text-[var(--brand)]'
                                  : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Account */}
          <div>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-[var(--text-muted)]">
              ACCOUNT
            </p>

            <div className="space-y-1">
              {accountItems.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={navClass}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[var(--accent)]" />
                        )}

                        <Icon
                          size={17}
                          strokeWidth={isActive ? 2 : 1.8}
                          className={
                            isActive
                              ? 'text-[var(--brand)]'
                              : 'text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]'
                          }
                        />

                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Workspace plan information */}
        <div className="shrink-0 border-t border-[var(--border)] p-4">
          <div className="mb-4 rounded-xl bg-[var(--surface-muted)] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                Workspace plan
              </span>

              <span className="rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[9px] font-semibold text-[var(--brand)]">
                PRO
              </span>
            </div>

            <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--text-secondary)]">
              Manage your team's workspace and subscription.
            </p>

            <NavLink
              to="/billing"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--brand)] transition hover:gap-2"
            >
              Manage plan
              <ArrowUpRight size={12} />
            </NavLink>
          </div>

          {/* User profile */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[11px] font-bold text-[var(--text-primary)]">
              JD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                Jordan Davis
              </p>
              <p className="mt-0.5 truncate text-[10px] text-[var(--text-muted)]">
                Workspace admin
              </p>
            </div>

            <LifeBuoy
              size={16}
              className="text-[var(--text-muted)]"
            />
          </div>
        </div>
      </aside>

      {/* Main application */}
      <div className="min-h-screen md:pl-[248px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-5 backdrop-blur-xl transition-colors duration-300 sm:px-8">

          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] md:hidden"
            >
              <Menu size={19} />
            </button>

            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium text-[var(--text-muted)]">
                Acme Workspace
              </p>

              <h1 className="mt-0.5 truncate text-[14px] font-semibold tracking-[-0.3px] text-[var(--text-primary)]">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1.5 sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-30" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
              </span>

              <span className="text-[10px] font-medium text-[var(--text-secondary)]">
                Workspace active
              </span>
            </div>

            <div className="h-6 w-px bg-[var(--border)]" />

            <div
              title="Jordan Davis"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--brand-soft)] text-[10px] font-bold text-[var(--brand)]"
            >
              JD
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[1500px] p-5 sm:p-8">
          <div key={location.pathname} className="pd-page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
