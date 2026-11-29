
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MessageSquare,
  Users,
} from 'lucide-react'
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
  Urgent: 'bg-[#f9e9e7] text-[#a7463f]',
  High: 'bg-[#f5efe2] text-[#96702e]',
  Normal: 'bg-[#edf1e9] text-[#617653]',
}

const statusStyles: Record<string, string> = {
  Open: 'text-[#47765a]',
  'In progress': 'text-[#9a763d]',
  Waiting: 'text-[#7b8490]',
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

export default function DashboardPage() {
  const [range, setRange] = useState<keyof typeof ticketData>('7')

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-8 pb-8">

      {/* Page introduction */}
      <section className="flex flex-col justify-between gap-5 border-b border-[#e2e5dd] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-medium text-[#7b857d]">
            {getFormattedDate()}
          </p>

          <h1 className="text-[26px] font-semibold tracking-[-0.8px] text-[#25352d]">
            {getGreeting()}, Jordan
          </h1>

          <p className="mt-1.5 text-sm text-[#737e76]">
            Here's an overview of your support operations.
          </p>
        </div>

        <Link
          to="/inbox"
          className="inline-flex w-fit items-center gap-2 rounded-md bg-[#243b32] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#304c40]"
        >
          Open inbox
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* Key metrics */}
      <section className="grid grid-cols-1 border-y border-[#e2e5dd] sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-[#e2e5dd] py-5 pr-5 sm:border-r lg:border-b-0">
          <p className="text-[13px] font-medium text-[#69766e]">
            Open conversations
          </p>

          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-[29px] font-semibold tracking-[-1px] text-[#25352d]">
              128
            </h2>
            <span className="text-xs font-medium text-[#b35d52]">
              +12.8%
            </span>
          </div>

          <p className="mt-1 text-xs text-[#89928b]">
            Compared to last week
          </p>
        </div>

        <div className="border-b border-[#e2e5dd] py-5 sm:pl-5 sm:pr-5 lg:border-b-0 lg:border-r">
          <p className="text-[13px] font-medium text-[#69766e]">
            Resolved today
          </p>

          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-[29px] font-semibold tracking-[-1px] text-[#25352d]">
              86
            </h2>
            <span className="text-xs font-medium text-[#477d5b]">
              +8.4%
            </span>
          </div>

          <p className="mt-1 text-xs text-[#89928b]">
            Compared to last week
          </p>
        </div>

        <div className="border-b border-[#e2e5dd] py-5 sm:border-r sm:pl-5 lg:border-b-0">
          <p className="text-[13px] font-medium text-[#69766e]">
            Avg. first response
          </p>

          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-[29px] font-semibold tracking-[-1px] text-[#25352d]">
              4m 32s
            </h2>
          </div>

          <p className="mt-1 text-xs text-[#477d5b]">
            12.5% faster this week
          </p>
        </div>

        <div className="py-5 sm:pl-5">
          <p className="text-[13px] font-medium text-[#69766e]">
            SLA at risk
          </p>

          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-[29px] font-semibold tracking-[-1px] text-[#a7463f]">
              7
            </h2>
            <span className="text-xs font-medium text-[#b35d52]">
              Needs attention
            </span>
          </div>

          <p className="mt-1 text-xs text-[#89928b]">
            Across open conversations
          </p>
        </div>
      </section>

      {/* Main operational area */}
      <section className="grid grid-cols-1 gap-9 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]">

        {/* Priority queue */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#25352d]">
                Priority queue
              </h2>
              <p className="mt-1 text-xs text-[#7b857d]">
                Conversations that need your team's attention
              </p>
            </div>

            <Link
              to="/tickets"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#42604f] hover:text-[#243b32]"
            >
              View all
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#e2e5dd] text-[10px] font-semibold uppercase tracking-[0.7px] text-[#879189]">
                  <th className="py-3 pr-4 font-medium">Conversation</th>
                  <th className="px-3 py-3 font-medium">Priority</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Assignee</th>
                  <th className="py-3 pl-3 text-right font-medium">Updated</th>
                </tr>
              </thead>

              <tbody>
                {conversations.map((conversation) => (
                  <tr
                    key={conversation.id}
                    className="border-b border-[#e9ebe5] transition-colors hover:bg-[#f0f1eb]"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ece9df] text-[10px] font-semibold text-[#596b5e]">
                          {conversation.initials}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[230px] truncate text-[13px] font-medium text-[#303b34]">
                            {conversation.subject}
                          </p>
                          <p className="mt-1 text-[11px] text-[#89928b]">
                            {conversation.id} · {conversation.customer} · {conversation.channel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`inline-flex rounded px-2 py-1 text-[10px] font-medium ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span className={`text-xs font-medium ${statusStyles[conversation.status]}`}>
                        {conversation.status}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span className="whitespace-nowrap text-xs text-[#69766e]">
                        {conversation.agent}
                      </span>
                    </td>

                    <td className="py-4 pl-3 text-right">
                      <span className="whitespace-nowrap text-[11px] text-[#89928b]">
                        {conversation.updated}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Team workload */}
        <aside className="min-w-0">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-[#25352d]">
              Team workload
            </h2>
            <p className="mt-1 text-xs text-[#7b857d]">
              Active conversations by agent
            </p>
          </div>

          <div className="divide-y divide-[#e5e8e1]">
            {agents.map((agent) => {
              const percentage = (agent.active / agent.capacity) * 100

              return (
                <div key={agent.name} className="py-4 first:pt-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9ede5] text-[10px] font-semibold text-[#526a58]">
                        {agent.initials}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#303b34]">
                          {agent.name}
                        </p>
                        <p className="mt-1 text-[11px] text-[#89928b]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-[#303b34]">
                        {agent.active}/{agent.capacity}
                      </p>
                      <p className="text-[10px] text-[#89928b]">
                        Active
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e9ece5]">
                    <div
                      className="h-full rounded-full bg-[#718a70]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <Link
            to="/team"
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#42604f] hover:text-[#243b32]"
          >
            View team
            <ArrowRight size={13} />
          </Link>
        </aside>
      </section>

      {/* Conversation activity chart */}
      <section className="border-t border-[#e2e5dd] pt-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-[#25352d]">
              Conversation volume
            </h2>
            <p className="mt-1 text-xs text-[#7b857d]">
              Incoming conversations over time
            </p>
          </div>

          <select
            value={range}
            onChange={(event) =>
              setRange(event.target.value as keyof typeof ticketData)
            }
            className="w-fit rounded-md border border-[#dfe4dc] bg-white px-3 py-2 text-xs text-[#526056] outline-none transition focus:border-[#78965e]"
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
                <linearGradient id="conversationGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#718a70" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#718a70" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#e7eae3"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#879189', fontSize: 11 }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#879189', fontSize: 11 }}
              />

              <Tooltip
                contentStyle={{
                  border: '1px solid #e2e5dd',
                  borderRadius: '8px',
                  fontSize: '12px',
                  boxShadow: '0 4px 16px rgba(30, 45, 35, 0.06)',
                }}
              />

              <Area
                type="monotone"
                dataKey="conversations"
                stroke="#526f59"
                strokeWidth={2}
                fill="url(#conversationGradient)"
                activeDot={{ r: 4, fill: '#526f59' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
