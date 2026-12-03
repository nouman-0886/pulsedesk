
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import {
  Activity,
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

const navClass = ({ isActive }: { isActive: boolean }) =>
  `group flex items-center gap-3 rounded-lg px-3 py-[9px] text-[13px] font-medium transition-colors ${
    isActive
      ? 'bg-[var(--surface-muted)] text-[var(--brand)]'
      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
  }`

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const pageTitle = pageTitles[location.pathname] ?? 'Page not found'

  const closeMenu = () => setMobileOpen(false)

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">

      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col
          border-r border-[var(--border)] bg-[var(--surface)]
          transition-transform duration-200
          md:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[var(--border)] px-5">
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--brand)] text-white">
              <Activity size={17} strokeWidth={2.2} />
            </div>

            <span className="text-[17px] font-semibold tracking-[-0.6px] text-[var(--text-primary)]">
              PulseDesk
            </span>
          </NavLink>

          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace selector */}
        <div className="px-4 pt-5">
          <button className="flex w-full items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-left transition hover:bg-[var(--surface-muted)]">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--brand)]">
              <span className="text-xs font-semibold">A</span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                Acme Workspace
              </p>
              <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                Professional plan
              </p>
            </div>

            <ChevronDown size={15} className="text-[var(--text-muted)]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-7">
          {sections.map((section) => (
            <div key={section.label} className="mb-7">
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-[1.2px] text-[var(--text-muted)]">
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
                          <Icon
                            size={17}
                            strokeWidth={1.8}
                            className={
                              isActive
                                ? 'text-[var(--brand)]'
                                : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'
                            }
                          />

                          <span className="flex-1">{item.label}</span>

                          {item.count && (
                            <span className="rounded-md bg-[var(--surface-muted)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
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

          <div>
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[1.2px] text-[var(--text-muted)]">
              ACCOUNT
            </p>

            <div className="space-y-1">
              <NavLink
                to="/settings"
                onClick={closeMenu}
                className={navClass}
              >
                {({ isActive }) => (
                  <>
                    <Settings
                      size={17}
                      strokeWidth={1.8}
                      className={
                        isActive
                          ? 'text-[var(--brand)]'
                          : 'text-[var(--text-muted)]'
                      }
                    />
                    Settings
                  </>
                )}
              </NavLink>

              <NavLink
                to="/billing"
                onClick={closeMenu}
                className={navClass}
              >
                {({ isActive }) => (
                  <>
                    <CreditCard
                      size={17}
                      strokeWidth={1.8}
                      className={
                        isActive
                          ? 'text-[var(--brand)]'
                          : 'text-[var(--text-muted)]'
                      }
                    />
                    Billing
                  </>
                )}
              </NavLink>
            </div>
          </div>
        </nav>

        {/* User profile */}
        <div className="shrink-0 border-t border-[var(--border)] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[11px] font-semibold text-[var(--text-primary)]">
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

            <button
              aria-label="Help and support"
              title="Help and support"
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
            >
              <LifeBuoy size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen md:pl-[248px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-5 transition-colors duration-200 sm:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] md:hidden"
            >
              <Menu size={19} />
            </button>

            <div>
              <p className="text-[10px] text-[var(--text-muted)]">
                Acme Workspace
              </p>
              <h1 className="mt-0.5 text-[14px] font-semibold tracking-[-0.2px] text-[var(--text-primary)]">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-[10px] text-[var(--text-secondary)] sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6d9a70]" />
              Workspace active
            </div>

            <div className="h-6 w-px bg-[var(--border)]" />

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[10px] font-semibold text-[var(--text-primary)]">
              JD
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-375 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default App
