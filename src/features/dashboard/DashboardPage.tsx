
import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  MessageSquare,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router'

const ticketData = {
  '7': [
    { day: 'Mon', conversations: 42 },
    { day: 'Tue', conversations: 56 },
    { day: 'Wed', conversations: 48 },
    { day: 'Thu', conversations: 71 },
    { day: 'Fri', conversations: 63 },
    { day: 'Sat', conversations: 82 },
    { day: 'Sun', conversations: 68 },
  ],
  '30': [
    { day: 'Week 1', conversations: 240 },
    { day: 'Week 2', conversations: 310 },
    { day: 'Week 3', conversations: 275 },
    { day: 'Week 4', conversations: 390 },
  ],
  '90': [
    { day: 'Sep', conversations: 820 },
    { day: 'Oct', conversations: 960 },
    { day: 'Nov', conversations: 1140 },
  ],
}

const conversations = [
  {
    id: 'TK-2048',
    subject: 'Payment charged twice for my order',
    customer: 'Olivia Parker',
    initials: 'OP',
    priority: 'Urgent',
    status: 'Open',
    agent: 'Sarah Johnson',
    channel: 'Email',
    updated: '4 min ago',
  },
  {
    id: 'TK-2047',
    subject: 'Unable to update delivery address',
    customer: 'James Wilson',
    initials: 'JW',
    priority: 'High',
    status: 'In progress',
    agent: 'Daniel Wilson',
    channel: 'Chat',
    updated: '12 min ago',
  },
  {
    id: 'TK-2045',
    subject: 'Refund still not received',
    customer: 'Sophia Bennett',
    initials: 'SB',
    priority: 'High',
    status: 'Waiting',
    agent: 'Sarah Johnson',
    channel: 'Email',
    updated: '28 min ago',
  },
  {
    id: 'TK-2042',
    subject: 'Product arrived with damaged packaging',
    customer: 'Noah Thompson',
    initials: 'NT',
    priority: 'Normal',
    status: 'Open',
    agent: 'Emily Martin',
    channel: 'Web',
    updated: '41 min ago',
  },
]

const agents = [
  {
    name: 'Sarah Johnson',
    role: 'Support specialist',
    initials: 'SJ',
    active: 8,
    capacity: 12,
  },
  {
    name: 'Daniel Wilson',
    role: 'Customer success',
    initials: 'DW',
    active: 6,
    capacity: 10,
  },
  {
    name: 'Emily Martin',
    role: 'Support specialist',
    initials: 'EM',
    active: 5,
    capacity: 10,
  },
]

const priorityStyles: Record<string, string> = {
  Urgent: 'priority-urgent',
  High: 'priority-high',
  Normal: 'priority-normal',
}

const statusStyles: Record<string, string> = {
  Open: 'status-open',
  'In progress': 'status-progress',
  Waiting: 'status-waiting',
}

function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function getFormattedDate() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())
}


function Metric({
  label,
  value,
  change,
  description,
  icon: Icon,
  variant = 'default',
}: {
  label: string
  value: string
  change?: string
  description: string
  icon: LucideIcon
  variant?: 'default' | 'featured' | 'danger'
}) {
  const featured = variant === 'featured'
  const danger = variant === 'danger'

  return (
    <article
      className={`group relative overflow-hidden rounded-[16px] border p-5 transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? 'border-[#243f36] bg-[#243f36] text-white shadow-[var(--shadow-md)]'
          : 'border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]'
      }`}
    >
      {featured && (
        <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/10" />
      )}

      <div className="relative flex items-center justify-between gap-3">
        <p
          className={`text-[12px] font-medium ${
            featured
              ? 'text-white/75'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          {label}
        </p>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
            featured
              ? 'bg-white/10 text-white'
              : danger
                ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
          }`}
        >
          <Icon size={17} strokeWidth={1.8} />
        </div>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-2">
        <h2
          className={`text-[34px] font-semibold leading-none tracking-[-1.8px] ${
            featured
              ? 'text-white'
              : danger
                ? 'text-[var(--danger)]'
                : 'text-[var(--text-primary)]'
          }`}
        >
          {value}
        </h2>

        {change && (
          <span
            className={`mb-0.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
              featured
                ? 'text-white'
                : 'text-[var(--success)]'
            }`}
          >
            <ArrowUpRight size={13} />
            {change}
          </span>
        )}
      </div>

      <p
        className={`relative mt-3 text-[11px] ${
          featured
            ? 'text-white/70'
            : 'text-[var(--text-muted)]'
        }`}
      >
        {description}
      </p>

      {featured && (
        <div className="pointer-events-none absolute -bottom-8 -right-5 h-24 w-24 rounded-full bg-white/[0.04] blur-xl" />
      )}
    </article>
  )
}


export default function DashboardPage() {
  const [range, setRange] = useState<keyof typeof ticketData>('7')

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-8">

      {/* Page introduction */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[1px] w-6 bg-[var(--accent)]" />
            <p className="pd-eyebrow">Workspace overview</p>
          </div>

          <h1 className="pd-page-title">
            {getGreeting()}, Jordan
          </h1>

          <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
            Here's what's happening across your support team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[11px] text-[var(--text-muted)]">
            {getFormattedDate()}
          </p>

          <Link
            to="/inbox"
            className="pd-button pd-button-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12px] font-semibold"
          >
            Open inbox
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Key metrics */}
      <section className="pd-stagger grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Open conversations"
          value="128"
          change="+12.8%"
          description="Compared to last week"
          icon={MessageSquare}
          variant="featured"
        />

        <Metric
          label="Resolved today"
          value="86"
          change="+8.4%"
          description="Compared to last week"
          icon={CheckCircle2}
        />

        <Metric
          label="Avg. first response"
          value="4m 32s"
          description="12.5% faster this week"
          icon={Clock3}
        />

        <Metric
          label="SLA at risk"
          value="7"
          description="Across open conversations"
          icon={AlertTriangle}
          variant="danger"
        />
      </section>

      {/* Operational overview */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">

        {/* Priority queue */}
        <div className="pd-card min-w-0 overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <h2 className="pd-section-title">
                  Priority queue
                </h2>
              </div>

              <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                Conversations that need your team's attention
              </p>
            </div>

            <Link
              to="/tickets"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-[var(--brand)] transition-all hover:gap-2.5"
            >
              View all
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[var(--border)] bg-[var(--surface-muted)]/60 text-[9px] font-semibold uppercase tracking-[1px] text-[var(--text-muted)]">
                  <th className="w-[43%] px-5 py-3 font-semibold sm:px-6">
                    Conversation
                  </th>
                  <th className="px-3 py-3 font-semibold">
                    Priority
                  </th>
                  <th className="px-3 py-3 font-semibold">
                    Status
                  </th>
                  <th className="hidden px-3 py-3 font-semibold lg:table-cell">
                    Assignee
                  </th>
                  <th className="hidden px-5 py-3 text-right font-semibold xl:table-cell">
                    Updated
                  </th>
                </tr>
              </thead>

              <tbody>
                {conversations.map((conversation) => (
                  <tr
                    key={conversation.id}
                    className="pd-table-row border-b border-[var(--border)] last:border-0"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[10px] font-semibold text-[var(--text-secondary)]">
                          {conversation.initials}
                        </div>

                        <div className="min-w-0">
                          <Link
                            to="/inbox"
                            className="block truncate text-[11px] font-semibold text-[var(--text-primary)] transition hover:text-[var(--brand)] sm:text-[12px]"
                          >
                            {conversation.subject}
                          </Link>

                          <p className="mt-1 truncate text-[10px] text-[var(--text-muted)]">
                            {conversation.id} · {conversation.customer} · {conversation.channel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-1 text-[9px] font-semibold ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`whitespace-nowrap text-[10px] font-medium ${statusStyles[conversation.status]}`}
                      >
                        {conversation.status}
                      </span>
                    </td>

                    <td className="hidden px-3 py-4 lg:table-cell">
                      <span className="block truncate text-[10px] text-[var(--text-secondary)]">
                        {conversation.agent}
                      </span>
                    </td>

                    <td className="hidden px-5 py-4 text-right xl:table-cell">
                      <span className="whitespace-nowrap text-[10px] text-[var(--text-muted)]">
                        {conversation.updated}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-6">
            <p className="text-[10px] text-[var(--text-muted)]">
              Showing 4 priority conversations
            </p>

            <Link
              to="/tickets"
              className="text-[10px] font-semibold text-[var(--brand)] hover:underline"
            >
              All tickets
            </Link>
          </div>
        </div>

        {/* Team workload */}
        <aside className="pd-card min-w-0 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[var(--accent)]" />
                <h2 className="pd-section-title">
                  Team workload
                </h2>
              </div>

              <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                Active conversations by agent
              </p>
            </div>

            <span className="rounded-lg bg-[var(--surface-muted)] px-2 py-1 text-[9px] font-semibold text-[var(--text-secondary)]">
              3 agents
            </span>
          </div>

          <div className="mt-5 divide-y divide-[var(--border)]">
            {agents.map((agent) => {
              const percentage = (agent.active / agent.capacity) * 100
              const isBusy = percentage >= 75

              return (
                <div key={agent.name} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[10px] font-semibold text-[var(--text-secondary)]">
                        {agent.initials}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-semibold text-[var(--text-primary)]">
                          {agent.name}
                        </p>
                        <p className="mt-1 truncate text-[10px] text-[var(--text-muted)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                        {agent.active}
                        <span className="ml-0.5 text-[10px] font-normal text-[var(--text-muted)]">
                          / {agent.capacity}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[9px] text-[var(--text-muted)]">
                        {Math.round(percentage)}% capacity
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 h-[5px] overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className={`pd-progress-fill h-full rounded-full ${
                        isBusy
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--brand)]'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <Link
            to="/team"
            className="group mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--brand)] transition-all hover:gap-2.5"
          >
            View team
            <ArrowRight size={13} />
          </Link>
        </aside>
      </section>

      {/* Conversation activity */}
      <section className="pd-card overflow-hidden">
        <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-[var(--accent)]" />
              <h2 className="pd-section-title">
                Conversation volume
              </h2>
            </div>

            <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
              Incoming conversations over time
            </p>
          </div>

          <select
            value={range}
            onChange={(event) =>
              setRange(event.target.value as keyof typeof ticketData)
            }
            className="w-fit rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[11px] font-medium text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        <div className="border-t border-[var(--border)] px-3 pb-5 pt-4 sm:px-5">
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={ticketData[range]}
                margin={{ top: 8, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="pdConversationGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--accent)"
                      stopOpacity={0.28}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--accent)"
                      stopOpacity={0.015}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="3 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                />

                <Tooltip
                  cursor={{
                    stroke: 'var(--border-strong)',
                    strokeDasharray: '4 4',
                  }}
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                    color: 'var(--text-primary)',
                    fontSize: '11px',
                    boxShadow: 'var(--shadow-md)',
                  }}
                  labelStyle={{
                    color: 'var(--text-secondary)',
                    marginBottom: '4px',
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="conversations"
                  name="Conversations"
                  stroke="var(--brand)"
                  strokeWidth={2.5}
                  fill="url(#pdConversationGradient)"
                  activeDot={{
                    r: 5,
                    fill: 'var(--accent)',
                    stroke: 'var(--surface)',
                    strokeWidth: 2,
                  }}
                  isAnimationActive
                  animationDuration={850}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              <span className="text-[10px] text-[var(--text-secondary)]">
                Incoming conversations
              </span>
            </div>

            <span className="text-[10px] text-[var(--text-muted)]">
              Sample analytics data
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
