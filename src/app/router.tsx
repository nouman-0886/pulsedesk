import { createBrowserRouter, Navigate } from "react-router";

import App from "./App";
import DashboardPage from "../features/dashboard/DashboardPage";
import InboxPage from "../features/inbox/InboxPage";
import CustomersPage from "../features/customers/CustomersPage";
import TicketsPage from "../features/tickets/TicketsPage";
import TeamPage from "../features/team/TeamPage";
import CopilotPage from "../features/copilot/CopilotPage";
import ReportsPage from "../features/reports/ReportsPage";
import SettingsPage from "../features/settings/SettingsPage";
import BillingPage from "../features/billing/BillingPage";

function ModulePage({ title }: { title: string }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-[#25352d]">{title}</h2>
      <p className="mt-2 text-sm text-[#68736c]">
        The {title} module is under development.
      </p>
    </section>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "inbox",
        element: <InboxPage />,
      },
      {
        path: "tickets",
        element: <TicketsPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      { path: "team", element: <TeamPage /> },
      { path: "copilot", element: <CopilotPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "settings", element: <SettingsPage /> },
      {
        path: "billing",
        element: <BillingPage />,
      },
      {
        path: "*",
        element: <ModulePage title="Page Not Found" />,
      },
    ],
  },
]);
