
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Users,
  Mail,
  MapPin,
  UserRound,
  MessageCircle,
  CheckCircle2,
  Clock3,
  StickyNote,
  ArrowUpRight,
  X,
  ShoppingBag,
  DollarSign,
  CalendarDays,
} from "lucide-react";

type Customer = {
  id: string;
  name: string;
  email: string;
  initials: string;
  company: string;
  location: string;
  status: "Active" | "Inactive";
  orders: number;
  spent: string;
  joined: string;
  tags: string[];
};

type InternalNote = {
  id: string;
  text: string;
  createdAt: string;
};

const customers: Customer[] = [
  {
    id: "CUS-1001",
    name: "Olivia Parker",
    email: "olivia.parker@example.com",
    initials: "OP",
    company: "Northstar Studio",
    location: "New York, USA",
    status: "Active",
    orders: 18,
    spent: "$2,480",
    joined: "Jan 12, 2025",
    tags: ["VIP", "Returning"],
  },
  {
    id: "CUS-1002",
    name: "James Wilson",
    email: "james.wilson@example.com",
    initials: "JW",
    company: "Wilson Creative",
    location: "London, UK",
    status: "Active",
    orders: 12,
    spent: "$1,840",
    joined: "Mar 08, 2025",
    tags: ["Returning"],
  },
  {
    id: "CUS-1003",
    name: "Sophia Bennett",
    email: "sophia.bennett@example.com",
    initials: "SB",
    company: "Independent",
    location: "Toronto, Canada",
    status: "Active",
    orders: 7,
    spent: "$920",
    joined: "Jun 21, 2025",
    tags: ["New"],
  },
  {
    id: "CUS-1004",
    name: "Noah Thompson",
    email: "noah.thompson@example.com",
    initials: "NT",
    company: "Thompson Goods",
    location: "Sydney, Australia",
    status: "Inactive",
    orders: 3,
    spent: "$340",
    joined: "Aug 14, 2025",
    tags: ["At risk"],
  },
  {
    id: "CUS-1005",
    name: "Emma Collins",
    email: "emma.collins@example.com",
    initials: "EC",
    company: "Collins & Co.",
    location: "Manchester, UK",
    status: "Active",
    orders: 24,
    spent: "$3,120",
    joined: "Nov 02, 2024",
    tags: ["VIP", "Returning"],
  },
];

const tagStyles: Record<string, string> = {
  VIP: "bg-[var(--surface-muted)] text-[var(--text-primary)]",
  Returning: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
  New: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
  "At risk": "bg-[var(--surface-muted)] text-[var(--danger)]",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState("CUS-1001");
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);

  const [notesByCustomer, setNotesByCustomer] = useState<
    Record<string, InternalNote[]>
  >({});
  const [noteDraft, setNoteDraft] = useState("");

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.id.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || customer.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const selectedCustomer =
    filteredCustomers.find((customer) => customer.id === selectedId) ??
    filteredCustomers[0];

  const activeCount = customers.filter(
    (customer) => customer.status === "Active",
  ).length;

  const inactiveCount = customers.length - activeCount;

  function selectCustomer(id: string) {
    setSelectedId(id);
    setIsMobileProfileOpen(true);
    setNoteDraft("");
  }

  function handleAddNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const noteText = noteDraft.trim();
    if (!noteText || !selectedCustomer) return;

    const newNote: InternalNote = {
      id: crypto.randomUUID(),
      text: noteText,
      createdAt: new Date().toLocaleString(),
    };

    setNotesByCustomer((previous) => ({
      ...previous,
      [selectedCustomer.id]: [
        ...(previous[selectedCustomer.id] ?? []),
        newNote,
      ],
    }));

    setNoteDraft("");
  }

  const customerNotes = selectedCustomer
    ? notesByCustomer[selectedCustomer.id] ?? []
    : [];

  return (
    <div className="space-y-6 text-[var(--text-primary)]">
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
            <span>WORKSPACE</span>
            <span>/</span>
            <span>CUSTOMERS</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            Customers
          </h1>

          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Manage relationships and understand customer activity.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
          <Users size={15} />
          <span>{customers.length} sample records</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[var(--text-secondary)]">
              Total customers
            </p>
            <Users size={17} className="text-[var(--text-muted)]" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums">
            {customers.length}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Sample customer records
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[var(--text-secondary)]">
              Active customers
            </p>
            <CheckCircle2 size={17} className="text-[var(--success)]" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums">
            {activeCount}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Currently active accounts
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[var(--text-secondary)]">
              Inactive customers
            </p>
            <Clock3 size={17} className="text-[var(--warning)]" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums">
            {inactiveCount}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            May need re-engagement
          </p>
        </div>
      </div>

      {/* Main directory */}
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {/* Directory toolbar */}
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-sm font-semibold">Customer directory</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Browse customer profiles and account information
            </p>
          </div>

          <div className="relative w-full sm:max-w-[280px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or ID..."
              aria-label="Search customers"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3 sm:px-5">
          {["All", "Active", "Inactive"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                filter === item
                  ? "bg-[var(--brand)] text-white"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {item}
              {item === "All" && (
                <span className="ml-2 opacity-70">{customers.length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start xl:grid-cols-[minmax(0,1fr)_320px]">
          {/* Customer list */}
          <div
            className={`min-w-0 ${
              isMobileProfileOpen ? "hidden xl:block" : "block"
            }`}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="bg-[var(--surface-muted)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="px-5 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Orders</th>
                    <th className="px-4 py-3.5">Total spent</th>
                    <th className="px-4 py-3.5"></th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => {
                    const isSelected = selectedCustomer?.id === customer.id;

                    return (
                      <tr
                        key={customer.id}
                        onClick={() => selectCustomer(customer.id)}
                        className={`cursor-pointer border-t border-[var(--border)] transition ${
                          isSelected
                            ? "bg-[var(--surface-muted)]"
                            : "hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-xs font-semibold text-[var(--text-primary)]">
                              {customer.initials}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold">
                                {customer.name}
                              </p>
                              <p className="mt-1 truncate text-[11px] text-[var(--text-muted)]">
                                {customer.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                customer.status === "Active"
                                  ? "bg-[var(--success)]"
                                  : "bg-[var(--text-muted)]"
                              }`}
                            />
                            {customer.status}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-xs tabular-nums text-[var(--text-secondary)]">
                          {customer.orders}
                        </td>

                        <td className="px-4 py-4 text-xs font-semibold tabular-nums">
                          {customer.spent}
                        </td>

                        <td className="px-4 py-4">
                          <ArrowUpRight
                            size={15}
                            className="text-[var(--text-muted)]"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredCustomers.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Users
                  size={24}
                  className="mx-auto text-[var(--text-muted)]"
                />
                <p className="mt-3 text-sm font-semibold">
                  No customers found
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Try a different search or filter.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3">
              <p className="text-[11px] text-[var(--text-muted)]">
                Showing {filteredCustomers.length} of {customers.length} records
              </p>
              <span className="text-[11px] text-[var(--text-muted)]">
                Customer directory
              </span>
            </div>
          </div>

          {/* Customer profile */}
          <aside
            className={`min-w-0 border-l border-[var(--border)] bg-[var(--surface)] ${
              isMobileProfileOpen ? "block" : "hidden"
            } xl:sticky xl:top-0 xl:block`}
          >
            {selectedCustomer ? (
              <div className="max-h-[calc(100dvh-190px)] overflow-y-auto">
                {/* Profile header */}
                <div className="border-b border-[var(--border)] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold">Customer profile</p>
                    <button
                      type="button"
                      onClick={() => setIsMobileProfileOpen(false)}
                      aria-label="Back to customer list"
                      className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--surface-muted)] xl:hidden"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-base font-semibold">
                      {selectedCustomer.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold">
                        {selectedCustomer.name}
                      </h3>
                      <p className="mt-1 truncate text-[11px] text-[var(--text-muted)]">
                        {selectedCustomer.company}
                      </p>
                      <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                        {selectedCustomer.id}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedCustomer.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2.5 py-1 text-[10px] font-medium ${tagStyles[tag]}`}
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-[10px] text-[var(--text-secondary)]">
                      {selectedCustomer.status}
                    </span>
                  </div>
                </div>

                {/* Customer metrics */}
                <div className="grid grid-cols-2 gap-2 border-b border-[var(--border)] p-4">
                  <div className="rounded-xl bg-[var(--surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <ShoppingBag size={13} />
                      <span className="text-[10px]">Orders</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold">
                      {selectedCustomer.orders}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <DollarSign size={13} />
                      <span className="text-[10px]">Total spent</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold">
                      {selectedCustomer.spent}
                    </p>
                  </div>
                </div>

                {/* Contact details */}
                <div className="space-y-4 border-b border-[var(--border)] p-5">
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Contact information
                  </h4>

                  <div className="flex gap-3">
                    <Mail size={15} className="mt-0.5 text-[var(--text-muted)]" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-[var(--text-muted)]">Email address</p>
                      <p className="mt-1 break-all text-xs">{selectedCustomer.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin size={15} className="mt-0.5 text-[var(--text-muted)]" />
                    <div>
                      <p className="text-[10px] text-[var(--text-muted)]">Location</p>
                      <p className="mt-1 text-xs">{selectedCustomer.location}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CalendarDays size={15} className="mt-0.5 text-[var(--text-muted)]" />
                    <div>
                      <p className="text-[10px] text-[var(--text-muted)]">Customer since</p>
                      <p className="mt-1 text-xs">{selectedCustomer.joined}</p>
                    </div>
                  </div>
                </div>

                {/* Activity */}
                <div className="border-b border-[var(--border)] p-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold">Recent activity</h4>
                    <span className="text-[10px] text-[var(--text-muted)]">Sample data</span>
                  </div>

                  <div className="mt-5 space-y-5">
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)]">
                        <CheckCircle2 size={14} className="text-[var(--success)]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium">Support conversation resolved</p>
                        <p className="mt-1 text-[11px] leading-5 text-[var(--text-muted)]">
                          Customer conversation marked as resolved.
                        </p>
                        <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                          Today · 10:42 AM
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)]">
                        <MessageCircle size={14} className="text-[var(--text-secondary)]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium">Customer interaction</p>
                        <p className="mt-1 text-[11px] leading-5 text-[var(--text-muted)]">
                          Customer contacted the support team.
                        </p>
                        <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                          Yesterday · 3:18 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)]">
                        <UserRound size={14} className="text-[var(--text-secondary)]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium">Customer account created</p>
                        <p className="mt-1 text-[11px] leading-5 text-[var(--text-muted)]">
                          Customer was added to the workspace.
                        </p>
                        <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                          {selectedCustomer.joined}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Internal notes */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <StickyNote size={15} className="text-[var(--text-secondary)]" />
                      <h4 className="text-xs font-semibold">Internal notes</h4>
                    </div>
                    <span className="rounded-md bg-[var(--surface-muted)] px-2 py-1 text-[9px] font-semibold tracking-wide text-[var(--text-secondary)]">
                      TEAM ONLY
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-5 text-[var(--text-muted)]">
                    Private notes visible only to your support team.
                  </p>

                  <form onSubmit={handleAddNote} className="mt-4">
                    <textarea
                      value={noteDraft}
                      onChange={(event) => setNoteDraft(event.target.value)}
                      placeholder="Write an internal note..."
                      rows={3}
                      className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs leading-5 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                    />

                    <div className="mt-2 flex justify-end">
                      <button
                        type="submit"
                        disabled={!noteDraft.trim()}
                        className="rounded-lg bg-[var(--brand)] px-4 py-2.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Add note
                      </button>
                    </div>
                  </form>

                  <div className="mt-4 space-y-3">
                    {customerNotes.length > 0 ? (
                      [...customerNotes].reverse().map((note) => (
                        <div
                          key={note.id}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3"
                        >
                          <p className="whitespace-pre-wrap break-words text-xs leading-5">
                            {note.text}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
                            <Clock3 size={11} />
                            {note.createdAt}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-lg border border-dashed border-[var(--border)] px-3 py-5 text-center">
                        <StickyNote
                          size={18}
                          className="mx-auto text-[var(--text-muted)]"
                        />
                        <p className="mt-2 text-[11px] font-medium">
                          No internal notes yet
                        </p>
                        <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                          Notes added by your team will appear here.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[400px] items-center justify-center p-6 text-center">
                <div>
                  <UserRound size={24} className="mx-auto text-[var(--text-muted)]" />
                  <p className="mt-3 text-sm font-semibold">Select a customer</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Choose a record to view its profile.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
