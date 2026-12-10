
import { useMemo, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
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
  ShoppingBag,
  DollarSign,
  CalendarDays,
  ArrowLeft,
  Sparkles,
  ChevronRight,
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
  VIP: "bg-[var(--accent-soft)] text-[var(--accent)]",
  Returning: "bg-[var(--brand-soft)] text-[var(--brand)]",
  New: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
  "At risk": "bg-[var(--danger-soft)] text-[var(--danger)]",
};

function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number;
  description: string;
  icon: typeof Users;
  accent: string;
}) {
  return (
    <div className="pd-card pd-fade-in group relative overflow-hidden p-4 transition duration-300 hover:-translate-y-0.5 sm:p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--text-secondary)]">
            {label}
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
            {value}
          </p>
          <p className="mt-1.5 text-[13px] text-[var(--text-muted)]">
            {description}
          </p>
        </div>

        <div className={`rounded-xl p-2.5 ${accent}`}>
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}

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
    const query = search.toLowerCase().trim();

    return customers.filter((customer) => {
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

  const customerNotes = selectedCustomer
    ? notesByCustomer[selectedCustomer.id] ?? []
    : [];

  function selectCustomer(id: string) {
    setSelectedId(id);
    setIsMobileProfileOpen(true);
    setNoteDraft("");
  }

  function handleCustomerKeyDown(
    event: KeyboardEvent<HTMLTableRowElement>,
    id: string,
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectCustomer(id);
    }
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

  return (
    <div className="space-y-6 text-[var(--text-primary)]">
      {/* Page heading */}
      <div className="pd-page-enter flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="pd-eyebrow mb-2 flex items-center gap-2">
            <span>WORKSPACE</span>
            <span className="opacity-50">/</span>
            <span>CUSTOMERS</span>
          </div>

          <h1 className="pd-page-title">Customer relationships</h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-[var(--text-secondary)]">
            Understand your customers, track their activity, and keep
            every relationship organized.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <Users size={15} className="text-[var(--brand)]" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {customers.length} customer records
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricCard
          label="Total customers"
          value={customers.length}
          description="All customer records"
          icon={Users}
          accent="bg-[var(--brand-soft)] text-[var(--brand)]"
        />

        <MetricCard
          label="Active customers"
          value={activeCount}
          description="Currently active accounts"
          icon={CheckCircle2}
          accent="bg-[var(--success-soft)] text-[var(--success)]"
        />

        <MetricCard
          label="Inactive customers"
          value={inactiveCount}
          description="May need re-engagement"
          icon={Clock3}
          accent="bg-[var(--warning-soft)] text-[var(--warning)]"
        />
      </div>

      {/* Main workspace */}
      <section className="pd-card pd-fade-in overflow-hidden">
        {/* Directory heading */}
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold">Customer directory</h2>
              <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[12px] font-medium text-[var(--text-muted)]">
                {filteredCustomers.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Search and manage your customer profiles
            </p>
          </div>

          <div className="relative w-full sm:max-w-[290px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or ID..."
              aria-label="Search customers"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "All", count: customers.length },
              { label: "Active", count: activeCount },
              { label: "Inactive", count: inactiveCount },
            ].map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => {
                  setFilter(item.label);
                  setIsMobileProfileOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition duration-200 ${
                  filter === item.label
                    ? "bg-[var(--brand)] text-[var(--text-inverse)] shadow-sm"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                {item.label}
                <span className="ml-1.5 opacity-70">{item.count}</span>
              </button>
            ))}
          </div>

          <span className="hidden text-[12px] text-[var(--text-muted)] sm:block">
            {filteredCustomers.length} results
          </span>
        </div>

        {/* Directory and profile */}
        <div className="grid min-w-0 grid-cols-1 items-start xl:grid-cols-[minmax(0,1fr)_340px]">
          {/* Customer list */}
          <div
            className={`min-w-0 ${
              isMobileProfileOpen ? "hidden xl:block" : "block"
            }`}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="bg-[var(--surface-muted)] text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="px-5 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Orders</th>
                    <th className="px-4 py-3.5">Total spent</th>
                    <th className="px-4 py-3.5"></th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => {
                    const isSelected =
                      selectedCustomer?.id === customer.id;

                    return (
                      <tr
                        key={customer.id}
                        tabIndex={0}
                        aria-selected={isSelected}
                        onClick={() => selectCustomer(customer.id)}
                        onKeyDown={(event) =>
                          handleCustomerKeyDown(event, customer.id)
                        }
                        className={`group cursor-pointer border-t border-[var(--border)] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${
                          isSelected
                            ? "bg-[var(--brand-soft)]"
                            : "hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold transition ${
                                isSelected
                                  ? "bg-[var(--brand)] text-[var(--text-inverse)]"
                                  : "bg-[var(--surface-muted)] text-[var(--text-primary)]"
                              }`}
                            >
                              {customer.initials}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold">
                                {customer.name}
                              </p>
                              <p className="mt-1 truncate text-[13px] text-[var(--text-muted)]">
                                {customer.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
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
                            className={`transition ${
                              isSelected
                                ? "text-[var(--brand)]"
                                : "text-[var(--text-muted)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            }`}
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
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-muted)]">
                  <Search size={20} className="text-[var(--text-muted)]" />
                </div>
                <p className="mt-3 text-sm font-semibold">
                  No customers found
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Try another name, email, ID or status filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("All");
                  }}
                  className="mt-4 text-xs font-semibold text-[var(--brand)] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3">
              <p className="text-[13px] text-[var(--text-muted)]">
                Showing {filteredCustomers.length} of {customers.length} records
              </p>
              <span className="text-[12px] text-[var(--text-muted)]">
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
                {/* Profile identity */}
                <div className="relative overflow-hidden border-b border-[var(--border)] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold">
                        Customer profile
                      </p>
                      <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                        Account overview
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMobileProfileOpen(false)}
                      aria-label="Back to customer list"
                      className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] xl:hidden"
                    >
                      <ArrowLeft size={17} />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)] text-base font-semibold text-[var(--text-inverse)] shadow-sm">
                      {selectedCustomer.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold">
                        {selectedCustomer.name}
                      </h3>
                      <p className="mt-1 truncate text-[13px] text-[var(--text-secondary)]">
                        {selectedCustomer.company}
                      </p>
                      <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                        {selectedCustomer.id}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selectedCustomer.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2.5 py-1 text-[12px] font-semibold ${tagStyles[tag] ?? "bg-[var(--surface-muted)] text-[var(--text-secondary)]"}`}
                      >
                        {tag}
                      </span>
                    ))}

                    <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
                      {selectedCustomer.status}
                    </span>
                  </div>
                </div>

                {/* Customer metrics */}
                <div className="grid grid-cols-2 gap-2 border-b border-[var(--border)] p-4">
                  <div className="rounded-xl bg-[var(--surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <ShoppingBag size={13} />
                      <span className="text-[12px]">Orders</span>
                    </div>
                    <p className="mt-2 text-xl font-semibold tabular-nums">
                      {selectedCustomer.orders}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <DollarSign size={13} />
                      <span className="text-[12px]">Total spent</span>
                    </div>
                    <p className="mt-2 text-xl font-semibold tabular-nums">
                      {selectedCustomer.spent}
                    </p>
                  </div>
                </div>

                {/* Contact information */}
                <div className="space-y-4 border-b border-[var(--border)] p-5">
                  <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Contact information
                  </h4>

                  <div className="flex gap-3">
                    <Mail
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                    />
                    <div className="min-w-0">
                      <p className="text-[12px] text-[var(--text-muted)]">
                        Email address
                      </p>
                      <p className="mt-1 break-all text-xs">
                        {selectedCustomer.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                    />
                    <div>
                      <p className="text-[12px] text-[var(--text-muted)]">
                        Location
                      </p>
                      <p className="mt-1 text-xs">
                        {selectedCustomer.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CalendarDays
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                    />
                    <div>
                      <p className="text-[12px] text-[var(--text-muted)]">
                        Customer since
                      </p>
                      <p className="mt-1 text-xs">
                        {selectedCustomer.joined}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent activity */}
                <div className="border-b border-[var(--border)] p-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold">Recent activity</h4>
                    <span className="text-[12px] text-[var(--text-muted)]">
                      Sample data
                    </span>
                  </div>

                  <div className="relative mt-5 space-y-5 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-[var(--border)]">
                    <div className="relative flex gap-3">
                      <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
                        <CheckCircle2
                          size={14}
                          className="text-[var(--success)]"
                        />
                      </div>
                      <div className="pt-0.5">
                        <p className="text-xs font-medium">
                          Support conversation resolved
                        </p>
                        <p className="mt-1 text-[13px] leading-5 text-[var(--text-muted)]">
                          Customer conversation marked as resolved.
                        </p>
                        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                          Today · 10:42 AM
                        </p>
                      </div>
                    </div>

                    <div className="relative flex gap-3">
                      <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
                        <MessageCircle
                          size={14}
                          className="text-[var(--text-secondary)]"
                        />
                      </div>
                      <div className="pt-0.5">
                        <p className="text-xs font-medium">
                          Customer interaction
                        </p>
                        <p className="mt-1 text-[13px] leading-5 text-[var(--text-muted)]">
                          Customer contacted the support team.
                        </p>
                        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
                          Yesterday · 3:18 PM
                        </p>
                      </div>
                    </div>

                    <div className="relative flex gap-3">
                      <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
                        <UserRound
                          size={14}
                          className="text-[var(--text-secondary)]"
                        />
                      </div>
                      <div className="pt-0.5">
                        <p className="text-xs font-medium">
                          Customer account created
                        </p>
                        <p className="mt-1 text-[13px] leading-5 text-[var(--text-muted)]">
                          Customer was added to the workspace.
                        </p>
                        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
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
                      <StickyNote
                        size={15}
                        className="text-[var(--brand)]"
                      />
                      <h4 className="text-xs font-semibold">
                        Internal notes
                      </h4>
                    </div>

                    <span className="rounded-md bg-[var(--accent-soft)] px-2 py-1 text-[11px] font-semibold tracking-wide text-[var(--accent)]">
                      TEAM ONLY
                    </span>
                  </div>

                  <p className="mt-2 text-[13px] leading-5 text-[var(--text-muted)]">
                    Private notes visible only to your support team.
                  </p>

                  <form onSubmit={handleAddNote} className="mt-4">
                    <textarea
                      value={noteDraft}
                      onChange={(event) => setNoteDraft(event.target.value)}
                      placeholder="Write an internal note..."
                      rows={3}
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs leading-5 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                    />

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[12px] text-[var(--text-muted)]">
                        {noteDraft.length}/500
                      </span>

                      <button
                        type="submit"
                        disabled={!noteDraft.trim()}
                        className="inline-flex items-center gap-2 rounded-lg pd-button pd-button-primary px-3.5 py-2.5 text-[13px] font-semibold text-[var(--text-inverse)] transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Add note
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </form>

                  <div className="mt-4 space-y-3">
                    {customerNotes.length > 0 ? (
                      [...customerNotes].reverse().map((note) => (
                        <div
                          key={note.id}
                          className="pd-fade-in rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3"
                        >
                          <p className="whitespace-pre-wrap break-words text-xs leading-5">
                            {note.text}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
                            <Clock3 size={11} />
                            {note.createdAt}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-xl border border-dashed border-[var(--border)] px-3 py-5 text-center">
                        <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface-muted)]">
                          <Sparkles
                            size={16}
                            className="text-[var(--text-muted)]"
                          />
                        </div>
                        <p className="mt-2 text-[13px] font-semibold">
                          No internal notes yet
                        </p>
                        <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                          Add a note to keep your team informed.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[400px] items-center justify-center p-6 text-center">
                <div>
                  <UserRound
                    size={24}
                    className="mx-auto text-[var(--text-muted)]"
                  />
                  <p className="mt-3 text-sm font-semibold">
                    Select a customer
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Choose a record to view its profile.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Small footer note */}
      <div className="flex items-center gap-2 px-1 text-[12px] text-[var(--text-muted)]">
        <ChevronRight size={12} />
        <span>
          Customer information shown here uses illustrative sample data.
        </span>
      </div>
    </div>
  );
}
