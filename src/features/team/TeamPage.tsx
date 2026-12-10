
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  Ticket,
  CheckCircle2,
  X,
  Mail,
  CalendarDays,
  ArrowUpRight,
  Clock3,
  ShieldCheck,
  Send,
  BriefcaseBusiness,
  Activity,
  ChevronRight,
} from "lucide-react";

type AgentStatus = "Active" | "Away" | "Invited";
type AgentRole = "Admin" | "Team Lead" | "Support Agent";

type Agent = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: AgentRole;
  status: AgentStatus;
  assigned: number;
  resolved: number;
  joined: string;
  color: string;
};

const initialAgents: Agent[] = [
  {
    id: "AG-001",
    name: "Jordan Davis",
    email: "jordan@acme.com",
    initials: "JD",
    role: "Admin",
    status: "Active",
    assigned: 18,
    resolved: 142,
    joined: "Jan 12, 2025",
    color: "bg-[var(--brand-soft)] text-[var(--brand)]",
  },
  {
    id: "AG-002",
    name: "Sarah Chen",
    email: "sarah@acme.com",
    initials: "SC",
    role: "Team Lead",
    status: "Active",
    assigned: 12,
    resolved: 118,
    joined: "Mar 04, 2025",
    color: "bg-[var(--accent-soft)] text-[var(--accent)]",
  },
  {
    id: "AG-003",
    name: "Alex Morgan",
    email: "alex@acme.com",
    initials: "AM",
    role: "Support Agent",
    status: "Active",
    assigned: 9,
    resolved: 86,
    joined: "Apr 18, 2025",
    color: "bg-[var(--info-soft)] text-[var(--info)]",
  },
  {
    id: "AG-004",
    name: "Emily Carter",
    email: "emily@acme.com",
    initials: "EC",
    role: "Support Agent",
    status: "Away",
    assigned: 6,
    resolved: 73,
    joined: "Jun 22, 2025",
    color: "bg-[var(--danger-soft)] text-[var(--danger)]",
  },
  {
    id: "AG-005",
    name: "Michael Lee",
    email: "michael@acme.com",
    initials: "ML",
    role: "Support Agent",
    status: "Active",
    assigned: 14,
    resolved: 64,
    joined: "Aug 10, 2025",
    color: "bg-[var(--success-soft)] text-[var(--success)]",
  },
  {
    id: "AG-006",
    name: "Olivia Brown",
    email: "olivia@acme.com",
    initials: "OB",
    role: "Support Agent",
    status: "Invited",
    assigned: 0,
    resolved: 0,
    joined: "Pending invitation",
    color: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
  },
];

const statusStyles: Record<AgentStatus, string> = {
  Active: "bg-[var(--success-soft)] text-[var(--success)]",
  Away: "bg-[var(--warning-soft)] text-[var(--warning)]",
  Invited: "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
};

const roleStyles: Record<AgentRole, string> = {
  Admin: "bg-[var(--accent-soft)] text-[var(--accent)]",
  "Team Lead": "bg-[var(--brand-soft)] text-[var(--brand)]",
  "Support Agent":
    "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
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
    <div className="pd-card group p-4 transition duration-300 hover:-translate-y-0.5 sm:p-5">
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

export default function TeamPage() {
  const [agents, setAgents] = useState(initialAgents);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] =
    useState<AgentRole>("Support Agent");
  const [inviteError, setInviteError] = useState("");

  const filteredAgents = useMemo(() => {
    const query = search.toLowerCase().trim();

    return agents.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(query) ||
        agent.email.toLowerCase().includes(query) ||
        agent.id.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "All" || agent.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [agents, search, roleFilter]);

  const activeCount = agents.filter(
    (agent) => agent.status === "Active",
  ).length;

  const totalAssigned = agents.reduce(
    (total, agent) => total + agent.assigned,
    0,
  );

  const totalResolved = agents.reduce(
    (total, agent) => total + agent.resolved,
    0,
  );

  const availableAgents = agents.filter(
    (agent) => agent.status !== "Invited",
  );

  const sortedAgents = [...availableAgents].sort(
    (a, b) => b.assigned - a.assigned,
  );

  const maxAssigned = Math.max(
    ...availableAgents.map((agent) => agent.assigned),
    1,
  );

  useEffect(() => {
    if (!selectedAgent && !inviteOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedAgent(null);
        setInviteOpen(false);
        setInviteError("");
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedAgent, inviteOpen]);

  useEffect(() => {
    document.body.style.overflow =
      selectedAgent || inviteOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedAgent, inviteOpen]);

  function inviteAgent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = inviteName.trim();
    const email = inviteEmail.trim().toLowerCase();

    if (!name || !email) {
      setInviteError("Please fill in all required fields.");
      return;
    }

    const exists = agents.some(
      (agent) => agent.email.toLowerCase() === email,
    );

    if (exists) {
      setInviteError("This email is already in the team.");
      return;
    }

    const nameParts = name.split(/\s+/);

    const initials = nameParts
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const newAgent: Agent = {
      id: `AG-${String(
        Math.max(
          0,
          ...agents.map((agent) =>
            Number(agent.id.replace("AG-", "")),
          ),
        ) + 1,
      ).padStart(3, "0")}`,
      name,
      email,
      initials,
      role: inviteRole,
      status: "Invited",
      assigned: 0,
      resolved: 0,
      joined: "Pending invitation",
      color:
        "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
    };

    setAgents((current) => [...current, newAgent]);
    setInviteName("");
    setInviteEmail("");
    setInviteRole("Support Agent");
    setInviteError("");
    setInviteOpen(false);
  }

  function closeInvite() {
    setInviteOpen(false);
    setInviteError("");
  }

  return (
    <div className="space-y-6 pb-8 text-[var(--text-primary)]">
      {/* Page heading */}
      <div className="pd-page-enter flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="pd-eyebrow mb-2 flex items-center gap-2">
            <span>INSIGHTS</span>
            <span className="opacity-50">/</span>
            <span>TEAM</span>
          </div>

          <h1 className="pd-page-title">Your people, at a glance.</h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-[var(--text-secondary)]">
            Manage your support team, understand workloads, and keep
            everyone moving in the same direction.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl pd-button pd-button-primary px-4 py-3 text-xs font-semibold text-[var(--text-inverse)] transition duration-200 hover:-translate-y-0.5"
        >
          <Plus size={15} />
          Invite member
        </button>
      </div>

      {/* Overview metrics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Team members"
          value={agents.length}
          description="Total workspace members"
          icon={Users}
          accent="bg-[var(--brand-soft)] text-[var(--brand)]"
        />

        <MetricCard
          label="Active agents"
          value={activeCount}
          description="Currently available"
          icon={UserCheck}
          accent="bg-[var(--success-soft)] text-[var(--success)]"
        />

        <MetricCard
          label="Open workload"
          value={totalAssigned}
          description="Currently assigned tickets"
          icon={Ticket}
          accent="bg-[var(--warning-soft)] text-[var(--warning)]"
        />

        <MetricCard
          label="Tickets resolved"
          value={totalResolved}
          description="Across all team members"
          icon={CheckCircle2}
          accent="bg-[var(--accent-soft)] text-[var(--accent)]"
        />
      </div>

      {/* Team directory */}
      <section className="pd-card pd-fade-in overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold">Team directory</h2>
              <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[12px] font-medium text-[var(--text-muted)]">
                {filteredAgents.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              People who keep your customer experience running.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search members..."
                aria-label="Search team members"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] sm:w-56"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              aria-label="Filter by role"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2.5 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
            >
              <option value="All">All roles</option>
              <option value="Admin">Admin</option>
              <option value="Team Lead">Team Lead</option>
              <option value="Support Agent">Support Agent</option>
            </select>
          </div>
        </div>

        {/* Desktop directory */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="bg-[var(--surface-muted)] text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <th className="px-5 py-3.5">Member</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Assigned</th>
                <th className="px-4 py-3.5">Resolved</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredAgents.map((agent) => (
                <tr
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className="group cursor-pointer border-t border-[var(--border)] transition duration-200 hover:bg-[var(--surface-muted)]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${agent.color}`}
                      >
                        {agent.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">
                          {agent.name}
                        </p>
                        <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                          {agent.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1.5 text-[12px] font-medium ${roleStyles[agent.role]}`}
                    >
                      {agent.role}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          agent.status === "Active"
                            ? "bg-[var(--success)]"
                            : agent.status === "Away"
                              ? "bg-[var(--warning)]"
                              : "bg-[var(--text-muted)]"
                        }`}
                      />
                      {agent.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                    {agent.assigned}
                  </td>

                  <td className="px-4 py-4 text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                    {agent.resolved}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <ArrowUpRight
                      size={15}
                      className="ml-auto text-[var(--text-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile directory */}
        <div className="divide-y divide-[var(--border)] md:hidden">
          {filteredAgents.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() => setSelectedAgent(agent)}
              className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-[var(--surface-muted)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${agent.color}`}
                >
                  {agent.initials}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">
                    {agent.name}
                  </p>
                  <p className="mt-1 truncate text-[13px] text-[var(--text-muted)]">
                    {agent.role}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-md px-2.5 py-1.5 text-[12px] font-medium ${statusStyles[agent.status]}`}
              >
                {agent.status}
              </span>
            </button>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="px-5 py-14 text-center">
            <Users
              size={23}
              className="mx-auto text-[var(--text-muted)]"
            />
            <p className="mt-3 text-sm font-semibold">
              No team members found
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try another name, email or role.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setRoleFilter("All");
              }}
              className="mt-3 text-xs font-semibold text-[var(--brand)] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3">
          <p className="text-[13px] text-[var(--text-muted)]">
            Showing {filteredAgents.length} of {agents.length} members
          </p>
          <span className="text-[12px] text-[var(--text-muted)]">
            Workspace team
          </span>
        </div>
      </section>

      {/* Workload */}
      <section className="pd-card pd-fade-in overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold">Agent workload</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              How currently assigned tickets are distributed.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-[var(--surface-muted)] px-3 py-2">
            <Activity size={14} className="text-[var(--brand)]" />
            <span className="text-[12px] font-medium text-[var(--text-secondary)]">
              {totalAssigned} open assignments
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="space-y-5">
            {sortedAgents.map((agent, index) => {
              const percentage =
                Math.round((agent.assigned / Math.max(totalAssigned, 1)) * 100);

              return (
                <div key={agent.id} className="pd-fade-in">
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-semibold ${agent.color}`}
                      >
                        {agent.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {agent.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-xs font-semibold tabular-nums">
                        {agent.assigned} tickets
                      </p>
                      <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                        {percentage}% of workload
                      </p>
                    </div>
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"
                    role="progressbar"
                    aria-label={`${agent.name} assigned workload`}
                    aria-valuenow={agent.assigned}
                    aria-valuemin={0}
                    aria-valuemax={maxAssigned}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        index === 0
                          ? "bg-[var(--brand)]"
                          : index === 1
                            ? "bg-[var(--accent)]"
                            : "bg-[var(--text-muted)]"
                      }`}
                      style={{
                        width: `${(agent.assigned / maxAssigned) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Workload summary */}
          <div className="flex flex-col justify-between pd-hero-surface rounded-2xl p-5">
            <div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <BriefcaseBusiness size={17} />
              </div>
              <p className="mt-5 text-xs text-white/70">
                Team assignments
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {totalAssigned}
              </p>
              <p className="mt-2 text-[13px] leading-5 text-white/65">
                Tickets currently distributed across available team members.
              </p>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-white/70">Available agents</span>
                <span className="font-semibold">
                  {availableAgents.length}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[13px]">
                <span className="text-white/70">Invitations pending</span>
                <span className="font-semibold">
                  {agents.filter((agent) => agent.status === "Invited").length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agent details drawer */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close agent details"
            onClick={() => setSelectedAgent(null)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="agent-drawer-title"
            className="pd-panel-enter absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[var(--border)] p-5">
              <div>
                <p className="pd-eyebrow">
                  TEAM MEMBER / {selectedAgent.id}
                </p>
                <h2
                  id="agent-drawer-title"
                  className="mt-2 text-lg font-semibold"
                >
                  Member details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold ${selectedAgent.color}`}
                >
                  {selectedAgent.initials}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-semibold">
                    {selectedAgent.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {selectedAgent.role}
                  </p>
                  <span
                    className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-[12px] font-medium ${statusStyles[selectedAgent.status]}`}
                  >
                    {selectedAgent.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[var(--surface-muted)] p-4">
                  <p className="text-[12px] text-[var(--text-muted)]">
                    Assigned tickets
                  </p>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">
                    {selectedAgent.assigned}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--surface-muted)] p-4">
                  <p className="text-[12px] text-[var(--text-muted)]">
                    Resolved tickets
                  </p>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">
                    {selectedAgent.resolved}
                  </p>
                </div>
              </div>

              <div className="space-y-5 border-t border-[var(--border)] pt-5">
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Member information
                </h4>

                <div className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                  />
                  <div className="min-w-0">
                    <p className="text-[12px] text-[var(--text-muted)]">
                      Email address
                    </p>
                    <p className="mt-1 break-all text-xs">
                      {selectedAgent.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                  />
                  <div>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      Workspace role
                    </p>
                    <p className="mt-1 text-xs">
                      {selectedAgent.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                  />
                  <div>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      Joined
                    </p>
                    <p className="mt-1 text-xs">
                      {selectedAgent.joined}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--text-muted)]"
                  />
                  <div>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      Current workload
                    </p>
                    <p className="mt-1 text-xs">
                      {selectedAgent.assigned} tickets assigned
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] p-4">
                <div className="flex items-center gap-2">
                  <Activity size={15} className="text-[var(--brand)]" />
                  <p className="text-xs font-semibold">
                    Workload distribution
                  </p>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div
                    className="h-full rounded-full bg-[var(--brand)]"
                    style={{
                      width: `${Math.min(
                        (selectedAgent.assigned / maxAssigned) * 100,
                        100,
                      )}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-[12px] text-[var(--text-muted)]">
                  Relative to the highest current agent workload.
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--border)] p-4">
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="w-full rounded-xl pd-button pd-button-primary py-3 text-xs font-semibold text-[var(--text-inverse)] transition"
              >
                Done
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Invite member modal */}
      {inviteOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={inviteAgent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-title"
            className="pd-surface pd-panel-enter w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Send size={16} />
                  </div>
                  <div>
                    <h2
                      id="invite-title"
                      className="text-sm font-semibold"
                    >
                      Invite team member
                    </h2>
                    <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                      Add someone to your workspace.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={closeInvite}
                aria-label="Close invitation form"
                className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <label
                  htmlFor="invite-name"
                  className="mb-2 block text-xs font-medium"
                >
                  Full name
                </label>
                <input
                  id="invite-name"
                  autoFocus
                  required
                  value={inviteName}
                  onChange={(event) => setInviteName(event.target.value)}
                  placeholder="e.g. Taylor Smith"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                />
              </div>

              <div>
                <label
                  htmlFor="invite-email"
                  className="mb-2 block text-xs font-medium"
                >
                  Email address
                </label>
                <input
                  id="invite-email"
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                />
              </div>

              <div>
                <label
                  htmlFor="invite-role"
                  className="mb-2 block text-xs font-medium"
                >
                  Workspace role
                </label>
                <select
                  id="invite-role"
                  value={inviteRole}
                  onChange={(event) =>
                    setInviteRole(event.target.value as AgentRole)
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-3 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                >
                  <option value="Support Agent">Support Agent</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              {inviteError && (
                <p
                  role="alert"
                  className="rounded-lg bg-[var(--danger-soft)] px-3 py-2.5 text-xs text-[var(--danger)]"
                >
                  {inviteError}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 border-t border-[var(--border)] p-4">
              <button
                type="button"
                onClick={closeInvite}
                className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)]"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl pd-button pd-button-primary px-4 py-2.5 text-xs font-semibold text-[var(--text-inverse)] transition"
              >
                Send invitation
                <ArrowUpRight size={13} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center gap-2 px-1 text-[12px] text-[var(--text-muted)]">
        <ChevronRight size={12} />
        <span>
          Team activity and performance figures use illustrative sample data.
        </span>
      </div>
    </div>
  );
}
