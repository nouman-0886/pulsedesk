
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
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
  variant = 'default',
}: {
  label: string
  value: string
  change?: string
  description: string
  variant?: 'default' | 'danger'
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors">
      <p className="text-[13px] font-medium text-[var(--text-secondary)]">
        {label}
      </p>

      <div className="mt-3 flex flex-wrap items-baseline gap-2">
        <h2
          className={`text-[28px] font-semibold tracking-[-1px] ${
            variant === 'danger'
              ? 'text-[var(--danger)]'
              : 'text-[var(--text-primary)]'
          }`}
        >
          {value}
        </h2>

        {change && (
          <span className="text-xs font-medium text-[var(--success)]">
            {change}
          </span>
        )}
      </div>

      <p className="mt-1.5 text-xs text-[var(--text-muted)]">
        {description}
      </p>
    </div>
  )
}

export default function DashboardPage() {
  const [range, setRange] = useState<keyof typeof ticketData>('7')

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-8">

      {/* Page introduction */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
            {getFormattedDate()}
          </p>

          <h1 className="text-[25px] font-semibold tracking-[-0.8px] text-[var(--text-primary)]">
            {getGreeting()}, Jordan
          </h1>

          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Here's an overview of your support operations.
          </p>
        </div>

        <Link
          to="/inbox"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          Open inbox
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* Key metrics */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Open conversations"
          value="128"
          change="+12.8%"
          description="Compared to last week"
        />

        <Metric
          label="Resolved today"
          value="86"
          change="+8.4%"
          description="Compared to last week"
        />

        <Metric
          label="Avg. first response"
          value="4m 32s"
          description="12.5% faster this week"
        />

        <Metric
          label="SLA at risk"
          value="7"
          description="Across open conversations"
          variant="danger"
        />
      </section>

      {/* Operational overview */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(270px,0.8fr)]">

        {/* Priority queue */}
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[var(--text-primary)]">
                Priority queue
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Conversations that need your team's attention
              </p>
            </div>

            <Link
              to="/tickets"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--brand)] hover:opacity-70"
            >
              View all
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="w-full">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border)] text-[10px] font-semibold uppercase tracking-[0.7px] text-[var(--text-muted)]">
                  <th className="w-[52%] pb-3 pr-2 font-medium sm:w-[43%]">
                    Conversation
                  </th>
                  <th className="w-[23%] px-1 pb-3 font-medium sm:w-[17%]">
                    Priority
                  </th>
                  <th className="hidden w-[18%] px-2 pb-3 font-medium sm:table-cell">
                    Status
                  </th>
                  <th className="hidden w-[22%] px-2 pb-3 font-medium lg:table-cell">
                    Assignee
                  </th>
                  <th className="hidden w-[18%] pb-3 pl-2 text-right font-medium xl:table-cell">
                    Updated
                  </th>
                </tr>
              </thead>

              <tbody>
                {conversations.map((conversation) => (
                  <tr
                    key={conversation.id}
                    className="border-b border-[var(--border)] last:border-0 transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <td className="py-4 pr-2">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[10px] font-semibold text-[var(--text-secondary)]">
                          {conversation.initials}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--text-primary)] sm:text-[13px]">
                            {conversation.subject}
                          </p>
                          <p className="mt-1 truncate text-[10px] text-[var(--text-muted)]">
                            {conversation.id} · {conversation.customer}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-1 py-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-1 text-[10px] font-medium ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>
                    </td>

                    <td className="hidden px-2 py-4 sm:table-cell">
                      <span className={`text-xs font-medium ${statusStyles[conversation.status]}`}>
                        {conversation.status}
                      </span>
                    </td>

                    <td className="hidden px-2 py-4 lg:table-cell">
                      <span className="block truncate text-xs text-[var(--text-secondary)]">
                        {conversation.agent}
                      </span>
                    </td>

                    <td className="hidden py-4 pl-2 text-right xl:table-cell">
                      <span className="whitespace-nowrap text-[11px] text-[var(--text-muted)]">
                        {conversation.updated}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-3 flex justify-between text-[10px] text-[var(--text-muted)] sm:hidden">
              <span>Showing 4 priority conversations</span>
              <Link to="/tickets" className="font-medium text-[var(--brand)]">
                View tickets
              </Link>
            </div>
          </div>
        </div>

        {/* Team workload */}
        <aside className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Team workload
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Active conversations by agent
            </p>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {agents.map((agent) => {
              const percentage = (agent.active / agent.capacity) * 100

              return (
                <div key={agent.name} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[10px] font-semibold text-[var(--text-secondary)]">
                        {agent.initials}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                          {agent.name}
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {agent.active}/{agent.capacity}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        Active
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <Link
            to="/team"
            className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[var(--brand)] hover:opacity-70"
          >
            View team
            <ArrowRight size={13} />
          </Link>
        </aside>
      </section>

      {/* Conversation activity */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Conversation volume
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Incoming conversations over time
            </p>
          </div>

          <select
            value={range}
            onChange={(event) =>
              setRange(event.target.value as keyof typeof ticketData)
            }
            className="w-fit rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={ticketData[range]}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="conversationGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity={0.25}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--accent)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '9px',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                }}
                labelStyle={{ color: 'var(--text-secondary)' }}
              />

              <Area
                type="monotone"
                dataKey="conversations"
                stroke="var(--brand)"
                strokeWidth={2.5}
                fill="url(#conversationGradient)"
                activeDot={{
                  r: 4,
                  fill: 'var(--brand)',
                  stroke: 'var(--surface)',
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
