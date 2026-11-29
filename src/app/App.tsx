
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

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const pageTitle = pageTitles[location.pathname] ?? 'Page not found'

  const closeMenu = () => setMobileOpen(false)

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#252c28]">

      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col
          border-r border-[#e5e8e1] bg-white
          transition-transform duration-200
          md:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="flex h-[68px] items-center justify-between border-b border-[#edf0e9] px-5">
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#243b32] text-[#dce7c9]">
              <Activity size={17} strokeWidth={2.2} />
            </div>

            <span className="text-[17px] font-semibold tracking-[-0.6px]">
              PulseDesk
            </span>
          </NavLink>

          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="rounded-md p-2 text-[#68736c] hover:bg-[#f0f1eb] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace */}
        <div className="px-4 pt-5">
          <button className="flex w-full items-center gap-3 rounded-lg border border-[#e5e8e1] px-3 py-2.5 text-left transition hover:bg-[#f8f9f6]">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#edf1e7] text-[#405c47]">
              <span className="text-xs font-semibold">A</span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">
                Acme Workspace
              </p>
              <p className="mt-0.5 text-[10px] text-[#929b94]">
                Professional plan
              </p>
            </div>

            <ChevronDown size={15} className="text-[#929b94]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-7">
          {sections.map((section) => (
            <div key={section.label} className="mb-7">
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-[1.2px] text-[#929b94]">
                {section.label}
              </p>

              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeMenu}
                      className={({ isActive }) => `
                        flex items-center gap-3 rounded-md px-3 py-[9px]
                        text-[12px] font-medium transition-colors
                        ${
                          isActive
                            ? 'bg-[#edf1e7] text-[#243b32]'
                            : 'text-[#68736c] hover:bg-[#f5f6f2] hover:text-[#252c28]'
                        }
                      `}
                    >
                      <Icon size={16} strokeWidth={1.8} />

                      <span className="flex-1">{item.label}</span>

                      {item.count && (
                        <span className="rounded bg-[#e9eee2] px-1.5 py-0.5 text-[10px] font-semibold text-[#405c47]">
                          {item.count}
                        </span>
                      )}
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}

          <div>
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[1.2px] text-[#929b94]">
              ACCOUNT
            </p>

            <div className="space-y-0.5">
              <NavLink
                to="/settings"
                onClick={closeMenu}
                className={({ isActive }) => `
                  flex items-center gap-3 rounded-md px-3 py-[9px]
                  text-[12px] font-medium transition-colors
                  ${
                    isActive
                      ? 'bg-[#edf1e7] text-[#243b32]'
                      : 'text-[#68736c] hover:bg-[#f5f6f2] hover:text-[#252c28]'
                  }
                `}
              >
                <Settings size={16} strokeWidth={1.8} />
                Settings
              </NavLink>

              <NavLink
                to="/billing"
                onClick={closeMenu}
                className={({ isActive }) => `
                  flex items-center gap-3 rounded-md px-3 py-[9px]
                  text-[12px] font-medium transition-colors
                  ${
                    isActive
                      ? 'bg-[#edf1e7] text-[#243b32]'
                      : 'text-[#68736c] hover:bg-[#f5f6f2] hover:text-[#252c28]'
                  }
                `}
              >
                <CreditCard size={16} strokeWidth={1.8} />
                Billing
              </NavLink>
            </div>
          </div>
        </nav>

        {/* User profile */}
        <div className="border-t border-[#edf0e9] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e2d6] text-[11px] font-semibold text-[#635442]">
              JD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">
                Jordan Davis
              </p>
              <p className="mt-0.5 truncate text-[10px] text-[#929b94]">
                Workspace admin
              </p>
            </div>

            <button
              aria-label="Help and support"
              title="Help and support"
              className="rounded-md p-2 text-[#929b94] hover:bg-[#f0f1eb] hover:text-[#405c47]"
            >
              <LifeBuoy size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen md:pl-[248px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#e5e8e1] bg-white px-5 sm:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-md p-2 text-[#68736c] hover:bg-[#f0f1eb] md:hidden"
            >
              <Menu size={19} />
            </button>

            <div>
              <p className="text-[10px] text-[#929b94]">
                Acme Workspace
              </p>
              <h1 className="mt-0.5 text-[14px] font-semibold tracking-[-0.2px]">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-[10px] text-[#68736c] sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6d9a70]" />
              Workspace active
            </div>

            <div className="h-6 w-px bg-[#e5e8e1]" />

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e2d6] text-[10px] font-semibold text-[#635442]">
              JD
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[1500px] p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default App
