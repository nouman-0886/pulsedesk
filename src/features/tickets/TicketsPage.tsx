
import { useMemo, useState } from "react";
import type { DragEvent } from "react";
import {
  Search,
  Ticket,
  Clock3,
  UserRound,
  ChevronDown,
  MoreHorizontal,
  Circle,
  CircleDot,
  CheckCircle2,
  GripVertical,
  X,
  ArrowUpRight,
  Filter,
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
    description:
      "Promotional discount code was not applied during checkout.",
    status: "Resolved",
    priority: "Low",
    assignee: "Alex Morgan",
    created: "Yesterday",
    category: "Orders",
  },
];

const columns: { status: TicketStatus; label: string }[] = [
  { status: "Open", label: "Open" },
  { status: "In Progress", label: "In progress" },
  { status: "Resolved", label: "Resolved" },
];

const priorityStyles: Record<TicketPriority, string> = {
  Urgent: "priority-urgent",
  High: "priority-high",
  Normal: "priority-normal",
  Low: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
};

const statusDot: Record<TicketStatus, string> = {
  Open: "bg-[#c36b60]",
  "In Progress": "bg-[#c49a50]",
  Resolved: "bg-[#789b76]",
};

const fieldClass =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#82977f] focus:ring-2 focus:ring-[#82977f]/15";

export default function TicketsPage() {
  const [tickets, setTickets] = useState(initialTickets);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedId, setSelectedId] = useState("TKT-1042");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [activeDropZone, setActiveDropZone] =
    useState<TicketStatus | null>(null);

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

  const selectedTicket = tickets.find(
    (ticket) => ticket.id === selectedId,
  );

  function updateTicket(
    id: string,
    updates: Partial<SupportTicket>,
  ) {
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

  function handleDragStart(
    event: DragEvent<HTMLDivElement>,
    id: string,
  ) {
    event.dataTransfer.setData("text/plain", id);
    event.dataTransfer.effectAllowed = "move";
    setDraggedId(id);
  }

  function handleDrop(
    event: DragEvent<HTMLDivElement>,
    status: TicketStatus,
  ) {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain");

    if (id) moveTicket(id, status);
  }

  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open",
  ).length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  const statCards = [
    {
      label: "Open tickets",
      count: openCount,
      note: "Awaiting action",
      icon: Circle,
      color: "text-[#c36b60]",
    },
    {
      label: "In progress",
      count: progressCount,
      note: "Currently being handled",
      icon: CircleDot,
      color: "text-[#c49a50]",
    },
    {
      label: "Resolved",
      count: resolvedCount,
      note: "Successfully completed",
      icon: CheckCircle2,
      color: "text-[#789b76]",
    },
  ];

  return (
    <div className="space-y-6 text-[var(--text-primary)]">
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-medium text-[var(--text-muted)]">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-[var(--text-secondary)]">Tickets</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Ticket management
          </h1>

          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Track, prioritize and resolve customer support requests.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
          <Ticket size={15} />
          {tickets.length} tickets
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_2px_10px_rgba(30,45,35,0.025)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  {stat.label}
                </p>
                <Icon size={17} className={stat.color} />
              </div>

              <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                {stat.count}
              </p>

              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {stat.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* Board heading and filters */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Ticket board
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Move tickets between columns to update their status.
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-60 sm:flex-none">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets..."
              aria-label="Search tickets"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[#82977f]"
            />
          </div>

          <div className="relative">
            <Filter
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              aria-label="Filter by priority"
              className="appearance-none rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-8 text-xs text-[var(--text-primary)] outline-none focus:border-[#82977f]"
            >
              <option value="All">All priorities</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
              <option value="Low">Low</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {columns.map((column) => {
          const columnTickets = filteredTickets.filter(
            (ticket) => ticket.status === column.status,
          );

          const isActiveDrop = activeDropZone === column.status;

          return (
            <section
              key={column.status}
              onDragOver={(event) => {
                event.preventDefault();
                setActiveDropZone(column.status);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setActiveDropZone(null);
                }
              }}
              onDrop={(event) => handleDrop(event, column.status)}
              className={`min-w-0 rounded-xl border p-3.5 transition-colors ${
                isActiveDrop
                  ? "border-[#82977f] bg-[#82977f]/10"
                  : "border-[var(--border)] bg-[var(--surface-muted)]"
              }`}
            >
              {/* Column header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${statusDot[column.status]}`}
                  />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {column.label}
                  </h3>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[var(--text-secondary)]">
                    {columnTickets.length}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={`More options for ${column.label}`}
                  className="rounded-md p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
                >
                  <MoreHorizontal size={17} />
                </button>
              </div>

              {/* Ticket cards */}
              <div className="space-y-3">
                {columnTickets.map((ticket) => {
                  const isSelected = selectedId === ticket.id;

                  return (
                    <div
                      key={ticket.id}
                      draggable
                      onDragStart={(event) =>
                        handleDragStart(event, ticket.id)
                      }
                      onDragEnd={() => {
                        setDraggedId(null);
                        setActiveDropZone(null);
                      }}
                      onClick={() => {
                        setSelectedId(ticket.id);
                        setIsDetailsOpen(true);
                      }}
                      className={`group cursor-pointer rounded-xl border bg-[var(--surface)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                        isSelected
                          ? "border-[#82977f] shadow-[0_0_0_2px_rgba(130,151,127,0.12)]"
                          : "border-[var(--border)] hover:border-[#a9b9a3]"
                      } ${draggedId === ticket.id ? "opacity-40" : ""}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold tracking-wide text-[var(--text-muted)]">
                          {ticket.id}
                        </span>

                        <GripVertical
                          size={15}
                          className="text-[var(--text-muted)] opacity-50 transition group-hover:opacity-100"
                        />
                      </div>

                      <h4 className="mt-3 text-[13px] font-semibold leading-5 text-[var(--text-primary)]">
                        {ticket.title}
                      </h4>

                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.7] text-[var(--text-secondary)]">
                        {ticket.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold ${priorityStyles[ticket.priority]}`}
                        >
                          {ticket.priority}
                        </span>

                        <span className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
                          {ticket.category}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[9px] font-semibold text-[var(--text-secondary)]">
                            {ticket.initials}
                          </div>

                          <span className="truncate text-[10px] font-medium text-[var(--text-secondary)]">
                            {ticket.customer}
                          </span>
                        </div>

                        <span className="flex shrink-0 items-center gap-1 text-[10px] text-[var(--text-muted)]">
                          <Clock3 size={11} />
                          {ticket.created}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {columnTickets.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 px-3 py-10 text-center">
                    <Ticket
                      size={20}
                      className="mx-auto text-[var(--text-muted)]"
                    />
                    <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
                      No tickets here
                    </p>
                    <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                      Tickets will appear in this column.
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Ticket details drawer */}
      {isDetailsOpen && selectedTicket && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close ticket details"
            onClick={() => setIsDetailsOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <aside className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            {/* Drawer header */}
            <div className="flex items-start justify-between border-b border-[var(--border)] p-5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Ticket details / {selectedTicket.id}
                </p>

                <h2 className="mt-2 pr-3 text-lg font-semibold leading-6 text-[var(--text-primary)]">
                  {selectedTicket.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                aria-label="Close drawer"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer content */}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-[11px] font-medium text-[var(--text-primary)]">
                  <span
                    className={`h-2 w-2 rounded-full ${statusDot[selectedTicket.status]}`}
                  />
                  {selectedTicket.status}
                </span>

                <span
                  className={`rounded-lg px-3 py-2 text-[11px] font-semibold ${priorityStyles[selectedTicket.priority]}`}
                >
                  {selectedTicket.priority} priority
                </span>
              </div>

              {/* Description */}
              <section>
                <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                  Description
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {selectedTicket.description}
                </p>
              </section>

              {/* Customer */}
              <section className="border-t border-[var(--border)] pt-5">
                <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                  Customer information
                </h3>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-muted)] text-xs font-semibold text-[var(--text-secondary)]">
                    {selectedTicket.initials}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {selectedTicket.customer}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                      Customer
                    </p>
                  </div>
                </div>
              </section>

              {/* Ticket information */}
              <section className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-5">
                <div>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Category
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    {selectedTicket.category}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Created
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    {selectedTicket.created}
                  </p>
                </div>
              </section>

              {/* Status */}
              <section className="border-t border-[var(--border)] pt-5">
                <label
                  htmlFor="ticket-status"
                  className="mb-2 block text-xs font-semibold text-[var(--text-primary)]"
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
                    className={`${fieldClass} appearance-none pr-9`}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>
              </section>

              {/* Priority */}
              <section>
                <label
                  htmlFor="ticket-priority"
                  className="mb-2 block text-xs font-semibold text-[var(--text-primary)]"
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
                    className={`${fieldClass} appearance-none pr-9`}
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                    <option value="Low">Low</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>
              </section>

              {/* Assignee */}
              <section>
                <label
                  htmlFor="ticket-assignee"
                  className="mb-2 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Assigned agent
                </label>

                <div className="relative">
                  <UserRound
                    size={14}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />

                  <select
                    id="ticket-assignee"
                    value={selectedTicket.assignee}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        assignee: event.target.value,
                      })
                    }
                    className={`${fieldClass} appearance-none pl-9 pr-9`}
                  >
                    <option>Jordan Davis</option>
                    <option>Sarah Chen</option>
                    <option>Alex Morgan</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>
              </section>
            </div>

            {/* Drawer footer */}
            <div className="border-t border-[var(--border)] bg-[var(--surface)] p-4">
              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] py-3 text-xs font-semibold text-[var(--canvas)] transition hover:bg-[var(--brand-hover)]"
              >
                Done
                <ArrowUpRight size={14} />
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
