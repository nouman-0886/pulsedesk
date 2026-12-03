import { useMemo, useState } from "react";
import {
  Search,
  Ticket,
  Clock3,
  UserRound,
  ChevronDown,
  MoreHorizontal,
  ArrowUpRight,
  Circle,
  CircleDot,
  CheckCircle2,
  GripVertical,
  X,
} from "lucide-react";

type TicketStatus = "Open" | "In Progress" | "Resolved";
type TicketPriority = "Urgent" | "High" | "Normal" | "Low";

type SupportTicket = {
  id: string;
  title: string;
  customer: string;
  initials: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignee: string;
  created: string;
  category: string;
};

const initialTickets: SupportTicket[] = [
  {
    id: "TKT-1042",
    title: "Order delivery is delayed",
    customer: "Olivia Parker",
    initials: "OP",
    description:
      "The customer reports that their order has not arrived within the expected delivery window.",
    status: "Open",
    priority: "Urgent",
    assignee: "Jordan Davis",
    created: "10 min ago",
    category: "Shipping",
  },
  {
    id: "TKT-1041",
    title: "Unable to update billing details",
    customer: "James Wilson",
    initials: "JW",
    description:
      "Customer is unable to save updated payment and billing information.",
    status: "Open",
    priority: "High",
    assignee: "Sarah Chen",
    created: "35 min ago",
    category: "Billing",
  },
  {
    id: "TKT-1040",
    title: "Product arrived damaged",
    customer: "Sophia Bennett",
    initials: "SB",
    description:
      "Customer received a damaged product and has requested a replacement.",
    status: "In Progress",
    priority: "High",
    assignee: "Jordan Davis",
    created: "1 hour ago",
    category: "Returns",
  },
  {
    id: "TKT-1039",
    title: "Request for invoice copy",
    customer: "Noah Thompson",
    initials: "NT",
    description:
      "Customer needs a copy of the invoice for their recent purchase.",
    status: "In Progress",
    priority: "Normal",
    assignee: "Alex Morgan",
    created: "2 hours ago",
    category: "Billing",
  },
  {
    id: "TKT-1038",
    title: "Account email change",
    customer: "Emma Collins",
    initials: "EC",
    description:
      "Customer requested assistance changing the email address associated with their account.",
    status: "Resolved",
    priority: "Normal",
    assignee: "Sarah Chen",
    created: "Yesterday",
    category: "Account",
  },
  {
    id: "TKT-1037",
    title: "Discount code not applying",
    customer: "Daniel Reed",
    initials: "DR",
    description: "Promotional discount code was not applied during checkout.",
    status: "Resolved",
    priority: "Low",
    assignee: "Alex Morgan",
    created: "Yesterday",
    category: "Orders",
  },
];

const columns: {
  status: TicketStatus;
  label: string;
}[] = [
  { status: "Open", label: "Open" },
  { status: "In Progress", label: "In progress" },
  { status: "Resolved", label: "Resolved" },
];

const priorityStyles: Record<TicketPriority, string> = {
  Urgent: "bg-[#f9e9e7] text-[#a7463f]",
  High: "bg-[#f5efe2] text-[#96702e]",
  Normal: "bg-[#edf1e9] text-[#617653]",
  Low: "bg-[#f1f2ef] text-[#78837a]",
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState(initialTickets);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedId, setSelectedId] = useState("TKT-1042");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [activeDropZone, setActiveDropZone] = useState<TicketStatus | null>(
    null,
  );

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        ticket.id.toLowerCase().includes(query) ||
        ticket.title.toLowerCase().includes(query) ||
        ticket.customer.toLowerCase().includes(query);

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return matchesSearch && matchesPriority;
    });
  }, [tickets, search, priorityFilter]);

  const selectedTicket = tickets.find((ticket) => ticket.id === selectedId);

  function updateTicket(id: string, updates: Partial<SupportTicket>) {
    setTickets((previous) =>
      previous.map((ticket) =>
        ticket.id === id ? { ...ticket, ...updates } : ticket,
      ),
    );
  }

  function moveTicket(id: string, status: TicketStatus) {
    updateTicket(id, { status });
    setDraggedId(null);
    setActiveDropZone(null);
  }

  function handleDragStart(event: React.DragEvent<HTMLDivElement>, id: string) {
    event.dataTransfer.setData("text/plain", id);
    event.dataTransfer.effectAllowed = "move";
    setDraggedId(id);
  }

  function handleDrop(
    event: React.DragEvent<HTMLDivElement>,
    status: TicketStatus,
  ) {
    event.preventDefault();

    const id = event.dataTransfer.getData("text/plain");

    if (id) {
      moveTicket(id, status);
    }
  }

  const openCount = tickets.filter((ticket) => ticket.status === "Open").length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#89928b]">
            WORKSPACE / TICKETS
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#25352d]">
            Ticket management
          </h1>

          <p className="mt-1 text-sm text-[#7b857d]">
            Track, prioritize and resolve customer support requests.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-xs text-[#526056]">
          <Ticket size={15} />
          {tickets.length} sample tickets
        </div>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#89928b]">Open tickets</p>
            <Circle size={15} className="text-[#a7463f]" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">
            {openCount}
          </p>
          <p className="mt-1 text-[11px] text-[#89928b]">Awaiting action</p>
        </div>

        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#89928b]">In progress</p>
            <CircleDot size={15} className="text-[#96702e]" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">
            {progressCount}
          </p>
          <p className="mt-1 text-[11px] text-[#89928b]">
            Currently being handled
          </p>
        </div>

        <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#89928b]">Resolved</p>
            <CheckCircle2 size={15} className="text-[#617653]" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-[#25352d]">
            {resolvedCount}
          </p>
          <p className="mt-1 text-[11px] text-[#89928b]">
            Successfully completed
          </p>
        </div>
      </div>

      {/* Board toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#354238]">Ticket board</h2>
          <p className="mt-1 text-xs text-[#89928b]">
            Drag tickets between columns to update their status.
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-56 sm:flex-none">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89928b]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets..."
              aria-label="Search tickets"
              className="w-full rounded-md border border-[#e2e5dd] bg-white py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#82977f]"
            />
          </div>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            aria-label="Filter by priority"
            className="rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-xs text-[#526056] outline-none focus:border-[#82977f]"
          >
            <option value="All">All priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Normal">Normal</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Kanban board */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {columns.map((column) => {
          const columnTickets = filteredTickets.filter(
            (ticket) => ticket.status === column.status,
          );

          return (
            <section
              key={column.status}
              onDragOver={(event) => {
                event.preventDefault();
                setActiveDropZone(column.status);
              }}
              onDragLeave={() => setActiveDropZone(null)}
              onDrop={(event) => handleDrop(event, column.status)}
              className={`min-w-0 rounded-lg border p-3 transition-colors ${
                activeDropZone === column.status
                  ? "border-[#82977f] bg-[#f0f4ed]"
                  : "border-[#e2e5dd] bg-[#f8f9f6]"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      column.status === "Open"
                        ? "bg-[#b65b50]"
                        : column.status === "In Progress"
                          ? "bg-[#b18b45]"
                          : "bg-[#78916b]"
                    }`}
                  />

                  <h3 className="text-xs font-semibold text-[#354238]">
                    {column.label}
                  </h3>

                  <span className="rounded bg-white px-2 py-0.5 text-[10px] text-[#89928b]">
                    {columnTickets.length}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={`More options for ${column.label}`}
                  className="rounded p-1 text-[#89928b] hover:bg-[#edf0ea]"
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>

              <div className="space-y-3">
                {columnTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    draggable
                    onDragStart={(event) => handleDragStart(event, ticket.id)}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setActiveDropZone(null);
                    }}
                    onClick={() => {
                      setSelectedId(ticket.id);
                      setIsDetailsOpen(true);
                    }}
                    className={`cursor-pointer rounded-md border bg-white p-3 transition hover:border-[#b7c5b2] hover:shadow-sm ${
                      selectedId === ticket.id
                        ? "border-[#82977f] ring-1 ring-[#82977f]/20"
                        : "border-[#e5e8e1]"
                    } ${
                      draggedId === ticket.id ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-medium text-[#89928b]">
                        {ticket.id}
                      </span>

                      <GripVertical
                        size={14}
                        className="shrink-0 text-[#b2b9b2]"
                      />
                    </div>

                    <h4 className="mt-3 text-xs font-semibold leading-5 text-[#354238]">
                      {ticket.title}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[#89928b]">
                      {ticket.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-1 text-[10px] font-medium ${priorityStyles[ticket.priority]}`}
                      >
                        {ticket.priority}
                      </span>

                      <span className="rounded bg-[#f1f2ef] px-2 py-1 text-[10px] text-[#78837a]">
                        {ticket.category}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#edf0ea] pt-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e9ede5] text-[9px] font-semibold text-[#526a58]">
                          {ticket.initials}
                        </div>

                        <span className="truncate text-[10px] text-[#69766e]">
                          {ticket.customer}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 text-[10px] text-[#a0a8a1]">
                        <Clock3 size={11} />
                        {ticket.created}
                      </div>
                    </div>
                  </div>
                ))}

                {columnTickets.length === 0 && (
                  <div className="rounded-md border border-dashed border-[#dfe4dc] px-3 py-8 text-center">
                    <Ticket size={18} className="mx-auto text-[#a0a8a1]" />
                    <p className="mt-2 text-[11px] text-[#89928b]">
                      No tickets in this column
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Selected ticket details */}

      {/* Ticket details drawer */}
      {isDetailsOpen && selectedTicket && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close ticket details"
            onClick={() => setIsDetailsOpen(false)}
            className="absolute inset-0 bg-black/30"
          />

          {/* Drawer */}
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col border-l border-[#e2e5dd] bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#e5e8e1] p-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#89928b]">
                  Ticket details / {selectedTicket.id}
                </p>

                <h2 className="mt-2 pr-4 text-lg font-semibold text-[#25352d]">
                  {selectedTicket.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                aria-label="Close drawer"
                className="rounded-md p-2 text-[#78837a] hover:bg-[#f2f3ee]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
              {/* Status and priority */}
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-[#edf1e9] px-3 py-1.5 text-[11px] font-medium text-[#617653]">
                  {selectedTicket.status}
                </span>

                <span
                  className={`rounded-md px-3 py-1.5 text-[11px] font-medium ${priorityStyles[selectedTicket.priority]}`}
                >
                  {selectedTicket.priority} priority
                </span>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold text-[#354238]">
                  Description
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#69766e]">
                  {selectedTicket.description}
                </p>
              </div>

              {/* Customer information */}
              <div className="border-t border-[#edf0ea] pt-5">
                <h3 className="text-xs font-semibold text-[#354238]">
                  Customer information
                </h3>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9ede5] text-xs font-semibold text-[#526a58]">
                    {selectedTicket.initials}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[#354238]">
                      {selectedTicket.customer}
                    </p>

                    <p className="mt-1 text-[11px] text-[#89928b]">Customer</p>
                  </div>
                </div>
              </div>

              {/* Ticket information */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#edf0ea] pt-5">
                <div>
                  <p className="text-[10px] text-[#89928b]">Category</p>
                  <p className="mt-1 text-xs font-medium text-[#354238]">
                    {selectedTicket.category}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[#89928b]">Created</p>
                  <p className="mt-1 text-xs font-medium text-[#354238]">
                    {selectedTicket.created}
                  </p>
                </div>
              </div>

              {/* Status control */}
              <div className="border-t border-[#edf0ea] pt-5">
                <label
                  htmlFor="ticket-status"
                  className="mb-2 block text-xs font-semibold text-[#354238]"
                >
                  Ticket status
                </label>

                <div className="relative">
                  <select
                    id="ticket-status"
                    value={selectedTicket.status}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        status: event.target.value as TicketStatus,
                      })
                    }
                    className="w-full appearance-none rounded-md border border-[#e2e5dd] bg-[#fafbf8] px-3 py-3 pr-9 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                  />
                </div>
              </div>

              {/* Priority control */}
              <div>
                <label
                  htmlFor="ticket-priority"
                  className="mb-2 block text-xs font-semibold text-[#354238]"
                >
                  Priority
                </label>

                <div className="relative">
                  <select
                    id="ticket-priority"
                    value={selectedTicket.priority}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        priority: event.target.value as TicketPriority,
                      })
                    }
                    className="w-full appearance-none rounded-md border border-[#e2e5dd] bg-[#fafbf8] px-3 py-3 pr-9 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                    <option value="Low">Low</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                  />
                </div>
              </div>

              {/* Assignee control */}
              <div>
                <label
                  htmlFor="ticket-assignee"
                  className="mb-2 block text-xs font-semibold text-[#354238]"
                >
                  Assigned agent
                </label>

                <div className="relative">
                  <UserRound
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                  />

                  <select
                    id="ticket-assignee"
                    value={selectedTicket.assignee}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        assignee: event.target.value,
                      })
                    }
                    className="w-full appearance-none rounded-md border border-[#e2e5dd] bg-[#fafbf8] py-3 pl-9 pr-9 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                  >
                    <option>Jordan Davis</option>
                    <option>Sarah Chen</option>
                    <option>Alex Morgan</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#e5e8e1] p-4">
              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                className="w-full rounded-md bg-[#243b32] py-3 text-xs font-medium text-white transition hover:bg-[#355345]"
              >
                Done
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
