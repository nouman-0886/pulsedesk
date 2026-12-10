import { NavLink } from 'react-router'
import { ArrowUpRight, ChevronsUpDown, LifeBuoy, X } from 'lucide-react'

import { navSections } from '../navigation'
import { prefetchPage } from '../routes'
import { BrandMark } from './BrandMark'

type SidebarProps = {
  open: boolean
  onClose: () => void
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-all duration-200 ${
    isActive
      ? 'bg-[var(--brand-soft)] text-[var(--brand)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--brand)_14%,transparent)]'
      : 'text-[var(--text-secondary)] hover:translate-x-0.5 hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
  }`

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <aside
      id="app-sidebar"
      aria-label="Main navigation"
      className={`pd-glass fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[var(--border)] transition-transform duration-300 ease-[var(--ease-emphasized)] md:translate-x-0 ${
        open ? 'translate-x-0 shadow-[var(--shadow-lg)]' : '-translate-x-full'
      }`}
    >
      {/* Brand */}
      <div className="flex h-[72px] shrink-0 items-center justify-between px-5">
        <NavLink to="/dashboard" onClick={onClose} className="group flex items-center gap-3">
          <BrandMark />
          <div>
            <span className="block text-[18px] font-bold tracking-[-0.04em] text-[var(--text-primary)]">
              PulseDesk
            </span>
            <span className="-mt-0.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Support OS
            </span>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] md:hidden"
        >
          <X size={18} />
        </button>
      </div>

      {/* Workspace switcher */}
      <div className="px-4 pt-1">
        <button
          type="button"
          className="pd-surface flex w-full items-center gap-3 rounded-xl p-2.5 text-left"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_oklab,var(--accent)_60%,#7a2c10)] text-sm font-bold text-white shadow-[var(--shadow-sm)]">
            A
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold text-[var(--text-primary)]">
              Acme Workspace
            </span>
            <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">Professional plan</span>
          </span>
          <ChevronsUpDown size={15} className="shrink-0 text-[var(--text-muted)]" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        {navSections.map((section) => (
          <div key={section.label} className="mb-6 last:mb-0">
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {section.label}
            </p>

            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon

                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={onClose}
                      onPointerEnter={() => prefetchPage(item.path)}
                      onFocus={() => prefetchPage(item.path)}
                      className={navClass}
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                          )}

                          <Icon
                            size={18}
                            strokeWidth={isActive ? 2.1 : 1.8}
                            className={
                              isActive
                                ? 'text-[var(--brand)]'
                                : 'text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]'
                            }
                          />

                          <span className="flex-1">{item.label}</span>

                          {item.count !== undefined && (
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                                isActive
                                  ? 'bg-[var(--brand)] text-[var(--text-inverse)]'
                                  : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Plan + profile */}
      <div className="shrink-0 space-y-4 border-t border-[var(--border)] p-4">
        <div className="pd-hero-surface rounded-xl p-3.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold">Monthly usage</span>
            <span className="tabular-nums text-white/70">68%</span>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="pd-progress-fill h-full w-[68%] rounded-full bg-gradient-to-r from-[#3ef0a1] to-[#ff9163]"
            />
          </div>
          <NavLink
            to="/billing"
            onClick={onClose}
            className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#9ff3c8] transition-all hover:gap-2"
          >
            Manage plan
            <ArrowUpRight size={13} />
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[12px] font-bold text-[var(--brand)]">
            JD
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--success)]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">Jordan Davis</p>
            <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">Workspace admin</p>
          </div>
          <a
            href="#help"
            aria-label="Help center"
            className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            <LifeBuoy size={17} />
          </a>
        </div>
      </div>
    </aside>
  )
}
