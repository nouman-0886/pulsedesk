import {
  Activity,
  BarChart3,
  CreditCard,
  Headset,
  Inbox,
  LayoutDashboard,
  Settings,
  Ticket,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  path: string
  icon: LucideIcon
  description: string
  count?: number
  /** Keyboard shortcut used with "G then <key>". */
  shortcut?: string
}

export type NavSection = {
  label: string
  items: NavItem[]
}

/** Single source of truth for navigation, page titles and the command palette. */
export const navSections: NavSection[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', path: '/dashboard', icon: LayoutDashboard, description: 'Support performance at a glance', shortcut: 'O' },
      { label: 'Inbox', path: '/inbox', icon: Inbox, description: 'Reply to customer conversations', count: 12, shortcut: 'I' },
      { label: 'Tickets', path: '/tickets', icon: Ticket, description: 'Kanban board of open tickets', shortcut: 'T' },
      { label: 'Customers', path: '/customers', icon: Users, description: 'Customer directory and history', shortcut: 'C' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Team', path: '/team', icon: Activity, description: 'Agents, roles and workload', shortcut: 'M' },
      { label: 'AI Copilot', path: '/copilot', icon: Headset, description: 'Draft replies and summaries', shortcut: 'A' },
      { label: 'Reports', path: '/reports', icon: BarChart3, description: 'Analytics and CSV exports', shortcut: 'R' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', path: '/settings', icon: Settings, description: 'Workspace, profile and theme', shortcut: 'S' },
      { label: 'Billing', path: '/billing', icon: CreditCard, description: 'Plan, usage and invoices', shortcut: 'B' },
    ],
  },
]

export const allNavItems = navSections.flatMap((section) => section.items)

export function getPageTitle(pathname: string) {
  return allNavItems.find((item) => pathname.startsWith(item.path))?.label ?? 'Page not found'
}
