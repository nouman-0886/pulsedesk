
import {
  createBrowserRouter,
  
  Navigate,
} from 'react-router'

import App from './App'
import DashboardPage from '../features/dashboard/DashboardPage'
import InboxPage from '../features/inbox/InboxPage'

function ModulePage({ title }: { title: string }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-[#91a398]">
        The {title} module is under development.
      </p>
    </section>
  )
}

export const router = createBrowserRouter([
  {
    path: 'inbox',
    element: <InboxPage />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'inbox',
        element: <ModulePage title="Inbox" />,
      },
      {
        path: 'tickets',
        element: <ModulePage title="Tickets" />,
      },
      {
        path: 'customers',
        element: <ModulePage title="Customers" />,
      },
      {
        path: 'team',
        element: <ModulePage title="Team" />,
      },
      {
        path: 'copilot',
        element: <ModulePage title="AI Copilot" />,
      },
      {
        path: 'reports',
        element: <ModulePage title="Reports" />,
      },
      {
        path: 'settings',
        element: <ModulePage title="Settings" />,
      },
      {
        path: 'billing',
        element: <ModulePage title="Billing" />,
      },
      {
        path: '*',
        element: <ModulePage title="Page Not Found" />,
      },
    ],
  },
])
