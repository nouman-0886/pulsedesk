import { createBrowserRouter, Navigate } from "react-router";

import App from "./App";
import DashboardPage from "../features/dashboard/DashboardPage";
import InboxPage from "../features/inbox/InboxPage";
import CustomersPage from "../features/customers/CustomersPage";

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
        element: <ModulePage title="Tickets" />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "team",
        element: <ModulePage title="Team" />,
      },
      {
        path: "copilot",
        element: <ModulePage title="AI Copilot" />,
      },
      {
        path: "reports",
        element: <ModulePage title="Reports" />,
      },
      {
        path: "settings",
        element: <ModulePage title="Settings" />,
      },
      {
        path: "billing",
        element: <ModulePage title="Billing" />,
      },
      {
        path: "*",
        element: <ModulePage title="Page Not Found" />,
      },
    ],
  },
]);
