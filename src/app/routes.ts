/**
 * Page modules, loaded on demand. Shared by the router (lazy routes) and the
 * sidebar (prefetch on hover), so a page usually loads before the user clicks.
 */
export const pageModules = {
  '/dashboard': () => import('../features/dashboard/DashboardPage'),
  '/inbox': () => import('../features/inbox/InboxPage'),
  '/tickets': () => import('../features/tickets/TicketsPage'),
  '/customers': () => import('../features/customers/CustomersPage'),
  '/team': () => import('../features/team/TeamPage'),
  '/copilot': () => import('../features/copilot/CopilotPage'),
  '/reports': () => import('../features/reports/ReportsPage'),
  '/settings': () => import('../features/settings/SettingsPage'),
  '/billing': () => import('../features/billing/BillingPage'),
} as const

export type PagePath = keyof typeof pageModules

const prefetched = new Set<string>()

export function prefetchPage(path: string) {
  if (prefetched.has(path) || !(path in pageModules)) return
  prefetched.add(path)
  void pageModules[path as PagePath]().catch(() => prefetched.delete(path))
}
