
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  Ticket,
  CheckCircle2,
  MoreHorizontal,
  X,
  Mail,
  CalendarDays,
  ArrowUpRight,
  Clock3,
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
    color: "bg-[#e8eee6] text-[#49634e]",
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
    color: "bg-[#eee9e1] text-[#8b6d43]",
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
    color: "bg-[#e9eaf0] text-[#59617f]",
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
    color: "bg-[#f1e9ec] text-[#986779]",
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
    color: "bg-[#e8eeee] text-[#4c7371]",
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
    color: "bg-[#f0ede5] text-[#897b5c]",
  },
];

const statusStyles: Record<AgentStatus, string> = {
  Active: "bg-[#eaf1e9] text-[#58765b]",
  Away: "bg-[#f5f0e5] text-[#987b42]",
  Invited: "bg-[#eef0f2] text-[#727d87]",
};

export default function TeamPage() {
  const [agents, setAgents] = useState(initialAgents);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<AgentRole>("Support Agent");
  const [inviteError, setInviteError] = useState("");

  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(search.toLowerCase()) ||
        agent.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "All" || agent.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [agents, search, roleFilter]);

  const activeCount = agents.filter((agent) => agent.status === "Active").length;
  const totalAssigned = agents.reduce(
    (total, agent) => total + agent.assigned,
    0,
  );
  const totalResolved = agents.reduce(
    (total, agent) => total + agent.resolved,
    0,
  );

  function inviteAgent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!inviteName.trim() || !inviteEmail.trim()) {
      setInviteError("Please fill in all required fields.");
      return;
    }

    const exists = agents.some(
      (agent) => agent.email.toLowerCase() === inviteEmail.toLowerCase(),
    );

    if (exists) {
      setInviteError("This email is already in the team.");
      return;
    }

    const nameParts = inviteName.trim().split(" ");
    const initials = nameParts
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const newAgent: Agent = {
      id: `AG-${String(agents.length + 1).padStart(3, "0")}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      initials,
      role: inviteRole,
      status: "Invited",
      assigned: 0,
      resolved: 0,
      joined: "Pending invitation",
      color: "bg-[#e8eee6] text-[#49634e]",
    };

    setAgents((current) => [...current, newAgent]);
    setInviteName("");
    setInviteEmail("");
    setInviteRole("Support Agent");
    setInviteError("");
    setInviteOpen(false);
  }

  return (
    <div className="space-y-7 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-[#8b948c]">
            Acme Workspace / Insights
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#25352d]">
            Team
          </h1>
          <p className="mt-1 text-sm text-[#78837a]">
            Manage your support team and monitor agent workload.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="flex items-center justify-center gap-2 rounded-md bg-[#243b32] px-4 py-3 text-xs font-medium text-white transition hover:bg-[#355345]"
        >
          <Plus size={15} />
          Invite member
        </button>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Team members",
            value: agents.length,
            detail: "Total members",
            icon: Users,
          },
          {
            label: "Active agents",
            value: activeCount,
            detail: "Currently available",
            icon: UserCheck,
          },
          {
            label: "Open workload",
            value: totalAssigned,
            detail: "Assigned tickets",
            icon: Ticket,
          },
          {
            label: "Tickets resolved",
            value: totalResolved,
            detail: "Across all agents",
            icon: CheckCircle2,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-lg border border-[#e5e8e1] bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#78837a]">{stat.label}</p>
                <Icon size={17} className="text-[#82917f]" />
              </div>
              <p className="mt-4 text-2xl font-semibold tabular-nums text-[#25352d]">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-[#9aa29b]">
                {stat.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Team directory */}
      <section className="overflow-hidden rounded-lg border border-[#e5e8e1] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#edf0ea] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#354238]">
              Team directory
            </h2>
            <p className="mt-1 text-xs text-[#8b948c]">
              {filteredAgents.length} members in this view
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aa29b]"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search members..."
                className="w-full rounded-md border border-[#e5e8e1] bg-[#fafbf8] py-2.5 pl-9 pr-3 text-xs text-[#354238] outline-none focus:border-[#82977f] sm:w-52"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="rounded-md border border-[#e5e8e1] bg-[#fafbf8] px-3 py-2.5 text-xs text-[#526057] outline-none focus:border-[#82977f]"
            >
              <option value="All">All roles</option>
              <option value="Admin">Admin</option>
              <option value="Team Lead">Team Lead</option>
              <option value="Support Agent">Support Agent</option>
            </select>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-[#edf0ea] bg-[#fafbf8]">
                <th className="px-5 py-3 text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Member
                </th>
                <th className="px-4 py-3 text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Role
                </th>
                <th className="px-4 py-3 text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Status
                </th>
                <th className="px-4 py-3 text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Assigned
                </th>
                <th className="px-4 py-3 text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Resolved
                </th>
                <th className="px-4 py-3 text-right text-[10px] font-medium uppercase tracking-wider text-[#929b93]">
                  Details
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredAgents.map((agent) => (
                <tr
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className="cursor-pointer border-b border-[#f0f2ed] transition hover:bg-[#fafbf8]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${agent.color}`}
                      >
                        {agent.initials}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#354238]">
                          {agent.name}
                        </p>
                        <p className="mt-1 text-[11px] text-[#929b93]">
                          {agent.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs text-[#647168]">
                    {agent.role}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1.5 text-[10px] font-medium ${statusStyles[agent.status]}`}
                    >
                      {agent.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-xs tabular-nums text-[#526057]">
                    {agent.assigned}
                  </td>
                  <td className="px-4 py-4 text-xs tabular-nums text-[#526057]">
                    {agent.resolved}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      aria-label={`View ${agent.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedAgent(agent);
                      }}
                      className="rounded-md p-2 text-[#89948b] hover:bg-[#eef1eb] hover:text-[#354238]"
                    >
                      <ArrowUpRight size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile member list */}
        <div className="divide-y divide-[#edf0ea] md:hidden">
          {filteredAgents.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() => setSelectedAgent(agent)}
              className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-[#fafbf8]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${agent.color}`}
                >
                  {agent.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#354238]">
                    {agent.name}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#929b93]">
                    {agent.role}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-md px-2 py-1.5 text-[10px] font-medium ${statusStyles[agent.status]}`}
              >
                {agent.status}
              </span>
            </button>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="px-5 py-12 text-center">
            <Users size={22} className="mx-auto text-[#a0aaa1]" />
            <p className="mt-3 text-sm font-medium text-[#526057]">
              No team members found
            </p>
            <p className="mt-1 text-xs text-[#929b93]">
              Try changing your search or role filter.
            </p>
          </div>
        )}
      </section>

      {/* Agent workload */}
      <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
        <div className="mb-5">
          <h2 className="text-sm font-semibold text-[#354238]">
            Agent workload
          </h2>
          <p className="mt-1 text-xs text-[#8b948c]">
            Current ticket distribution across your team.
          </p>
        </div>

        <div className="space-y-5">
          {agents
            .filter((agent) => agent.status !== "Invited")
            .sort((a, b) => b.assigned - a.assigned)
            .map((agent) => (
              <div key={agent.id}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-xs font-medium text-[#526057]">
                      {agent.name}
                    </span>
                    <span className="text-[10px] text-[#a0aaa1]">
                      {agent.assigned} tickets
                    </span>
                  </div>
                  <span className="text-[10px] text-[#929b93]">
                    {Math.round((agent.assigned / Math.max(totalAssigned, 1)) * 100)}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#eef1eb]">
                  <div
                    className="h-full rounded-full bg-[#82977f] transition-all"
                    style={{
                      width: `${(agent.assigned / Math.max(totalAssigned, 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Agent details drawer */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close agent details"
            onClick={() => setSelectedAgent(null)}
            className="absolute inset-0 bg-black/30"
          />

          <aside className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-[#e2e5dd] bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#e5e8e1] p-5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#89928b]">
                  Team member / {selectedAgent.id}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-[#25352d]">
                  Member details
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                aria-label="Close details"
                className="rounded-md p-2 text-[#78837a] hover:bg-[#f2f3ee]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-base font-semibold ${selectedAgent.color}`}
                >
                  {selectedAgent.initials}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#354238]">
                    {selectedAgent.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#89928b]">
                    {selectedAgent.role}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-md px-2.5 py-1 text-[10px] font-medium ${statusStyles[selectedAgent.status]}`}
                  >
                    {selectedAgent.status}
                  </span>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#edf0ea] pt-5">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#89928b]" />
                  <div>
                    <p className="text-[10px] text-[#929b93]">Email address</p>
                    <p className="mt-1 text-xs text-[#354238]">
                      {selectedAgent.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays size={16} className="text-[#89928b]" />
                  <div>
                    <p className="text-[10px] text-[#929b93]">Joined</p>
                    <p className="mt-1 text-xs text-[#354238]">
                      {selectedAgent.joined}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 size={16} className="text-[#89928b]" />
                  <div>
                    <p className="text-[10px] text-[#929b93]">Assigned tickets</p>
                    <p className="mt-1 text-xs text-[#354238]">
                      {selectedAgent.assigned} currently assigned
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[#edf0ea] pt-5">
                <div className="rounded-md bg-[#fafbf8] p-4">
                  <p className="text-[10px] text-[#929b93]">
                    Assigned tickets
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[#354238]">
                    {selectedAgent.assigned}
                  </p>
                </div>
                <div className="rounded-md bg-[#fafbf8] p-4">
                  <p className="text-[10px] text-[#929b93]">
                    Resolved tickets
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[#354238]">
                    {selectedAgent.resolved}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e5e8e1] p-4">
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="w-full rounded-md bg-[#243b32] py-3 text-xs font-medium text-white transition hover:bg-[#355345]"
              >
                Done
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Invite member modal */}
      {inviteOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4">
          <form
            onSubmit={inviteAgent}
            className="w-full max-w-[440px] rounded-lg border border-[#e5e8e1] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#edf0ea] p-5">
              <div>
                <h2 className="text-base font-semibold text-[#354238]">
                  Invite team member
                </h2>
                <p className="mt-1 text-xs text-[#89928b]">
                  Add a new member to your workspace.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInviteOpen(false);
                  setInviteError("");
                }}
                aria-label="Close invitation form"
                className="rounded-md p-2 text-[#78837a] hover:bg-[#f2f3ee]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-[#526057]">
                  Full name
                </label>
                <input
                  autoFocus
                  value={inviteName}
                  onChange={(event) => setInviteName(event.target.value)}
                  placeholder="e.g. Taylor Smith"
                  className="w-full rounded-md border border-[#e2e5dd] bg-[#fafbf8] px-3 py-3 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#526057]">
                  Email address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-md border border-[#e2e5dd] bg-[#fafbf8] px-3 py-3 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#526057]">
                  Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(event) =>
                    setInviteRole(event.target.value as AgentRole)
                  }
                  className="w-full rounded-md border border-[#e2e5dd] bg-[#fafbf8] px-3 py-3 text-xs text-[#354238] outline-none focus:border-[#82977f]"
                >
                  <option value="Support Agent">Support Agent</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              {inviteError && (
                <p className="text-xs text-red-600">{inviteError}</p>
              )}
            </div>

            <div className="flex justify-end gap-2 border-t border-[#edf0ea] p-4">
              <button
                type="button"
                onClick={() => {
                  setInviteOpen(false);
                  setInviteError("");
                }}
                className="rounded-md border border-[#e2e5dd] px-4 py-2.5 text-xs font-medium text-[#647168] hover:bg-[#fafbf8]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#243b32] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#355345]"
              >
                Send invitation
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
