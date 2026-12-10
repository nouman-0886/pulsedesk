
import { Suspense, lazy, useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  MessageSquare,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

import { useCountUp } from '../../hooks/useCountUp'
import { PulseOrb } from './PulseOrb'

// Recharts is large, so the chart streams in after the rest of the page.
const VolumeChart = lazy(() => import('./VolumeChart'))
import {
  agents,
  conversations,
  metricTrends,
  priorityStyles,
  statusStyles,
  ticketData,
} from './data'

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


type MetricProps = {
  label: string
  value: number
  format?: (value: number) => string
  change?: string
  changeTone?: 'up' | 'down'
  description: string
  icon: LucideIcon
  trend: number[]
  tone?: 'brand' | 'accent' | 'info' | 'danger'
}

const toneStyles = {
  brand: { tile: 'from-[var(--glow)] to-[var(--brand)]', stroke: 'var(--glow)' },
  accent: { tile: 'from-[#ffb48f] to-[var(--accent)]', stroke: 'var(--accent)' },
  info: { tile: 'from-[var(--glow-2)] to-[var(--info)]', stroke: 'var(--glow-2)' },
  danger: { tile: 'from-[#ff9d8f] to-[var(--danger)]', stroke: 'var(--danger)' },
}

/** Tiny inline-SVG trend line (no chart library needed). */
function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const width = 120
  const height = 36
  const min = Math.min(...data)
  const max = Math.max(...data)
  const points = data.map((value, index) => [
    (index / (data.length - 1)) * width,
    height - 3 - ((value - min) / (max - min || 1)) * (height - 6),
  ])
  const line = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-9 w-[min(120px,40%)] min-w-[72px] overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={points.at(-1)![0]} cy={points.at(-1)![1]} r="3" fill={color} />
    </svg>
  )
}

function Metric({
  label,
  value,
  format = (v) => Math.round(v).toLocaleString(),
  change,
  changeTone = 'up',
  description,
  icon: Icon,
  trend,
  tone = 'brand',
}: MetricProps) {
  const animated = useCountUp(value)
  const styles = toneStyles[tone]

  return (
    <article className="pd-surface pd-tilt rounded-[var(--radius-xl)] p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-[var(--text-secondary)]">{label}</p>
        <div
          className={`pd-depth flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${styles.tile} text-white shadow-[var(--shadow-md),inset_0_1px_0_rgb(255_255_255/0.35)]`}
        >
          <Icon size={18} strokeWidth={2} />
        </div>
      </div>

      <div className="pd-depth-sm mt-5 flex items-end justify-between gap-3">
        <p
          className={`whitespace-nowrap text-[34px] font-semibold leading-none tracking-[-0.045em] tabular-nums ${
            tone === 'danger' ? 'text-[var(--danger)]' : 'text-[var(--text-primary)]'
          }`}
        >
          {format(animated)}
        </p>
        <Sparkline data={trend} color={styles.stroke} id={`spark-${tone}`} />
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
        {change && (
          <span
            className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-semibold ${
              changeTone === 'up'
                ? 'bg-[var(--success-soft)] text-[var(--success)]'
                : 'bg-[var(--danger-soft)] text-[var(--danger)]'
            }`}
          >
            {changeTone === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {change}
          </span>
        )}
        {description}
      </p>
    </article>
  )
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[22px] font-semibold tracking-[-0.03em] tabular-nums text-white">{value}</p>
      <p className="mt-0.5 text-[12px] text-white/60">{label}</p>
    </div>
  )
}

export default function DashboardPage() {
  const [range, setRange] = useState<keyof typeof ticketData>('7')

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-6 pb-8">

      {/* Hero: greeting, live summary and the 3D pulse globe */}
      <section className="pd-hero-surface grid min-h-[340px] grid-cols-1 overflow-hidden rounded-[28px] lg:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 flex flex-col justify-between gap-8 p-6 sm:p-9">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-white/80 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3ef0a1] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3ef0a1]" />
              </span>
              Live · {getFormattedDate()}
            </div>

            <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.05] tracking-[-0.045em] text-white">
              {getGreeting()}, Jordan.
              <span className="block bg-gradient-to-r from-[#c6ffe3] via-[#3ef0a1] to-[#ff9163] bg-clip-text text-transparent">
                Your queue is in good shape.
              </span>
            </h2>

            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-white/70">
              86 conversations resolved today. <strong className="font-semibold text-white">7 are close to breaching SLA</strong>, so start there.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/inbox"
                className="pd-button inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[14px] font-semibold text-[#0c241d] shadow-[0_8px_24px_-8px_rgb(0_0_0/0.5)] hover:-translate-y-0.5"
              >
                Open inbox
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/tickets"
                className="pd-button inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2.5 text-[14px] font-semibold text-white backdrop-blur hover:bg-white/[0.12]"
              >
                <AlertTriangle size={15} className="text-[#ff9163]" />
                Review SLA risks
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
            <HeroStat label="Customer satisfaction" value="96.4%" />
            <HeroStat label="Agents online" value="3 / 4" />
            <HeroStat label="Avg. resolution" value="2h 14m" />
          </div>
        </div>

        <div className="relative min-h-[280px]">
          <PulseOrb className="absolute inset-0 h-full w-full" />

          {/* Floating glass chips */}
          <div className="pd-float absolute left-[8%] top-[16%] rounded-2xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5 backdrop-blur-md">
            <p className="text-[13px] text-white/60">Live load</p>
            <p className="text-[16px] font-semibold tabular-nums text-white">68%</p>
          </div>
          <div
            className="pd-float absolute bottom-[14%] right-[8%] rounded-2xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5 backdrop-blur-md"
            style={{ animationDelay: '-2.5s' }}
          >
            <p className="text-[13px] text-white/60">This week</p>
            <p className="inline-flex items-center gap-1 text-[16px] font-semibold text-[#3ef0a1]">
              <ArrowUpRight size={15} />
              12.8%
            </p>
          </div>
        </div>
      </section>

      {/* Key metrics */}
      <section className="pd-stagger grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
        <Metric
          label="Open conversations"
          value={128}
          change="12.8%"
          description="vs last week"
          icon={MessageSquare}
          trend={metricTrends.open}
          tone="brand"
        />
        <Metric
          label="Resolved today"
          value={86}
          change="8.4%"
          description="vs last week"
          icon={CheckCircle2}
          trend={metricTrends.resolved}
          tone="info"
        />
        <Metric
          label="Avg. first response"
          value={272}
          format={(v) => `${Math.floor(v / 60)}m ${String(Math.round(v % 60)).padStart(2, '0')}s`}
          change="12.5%"
          description="faster"
          icon={Clock3}
          trend={metricTrends.response}
          tone="accent"
        />
        <Metric
          label="SLA at risk"
          value={7}
          change="2"
          changeTone="down"
          description="since yesterday"
          icon={AlertTriangle}
          trend={metricTrends.risk}
          tone="danger"
        />
      </section>

      {/* Operational overview */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">

        {/* Priority queue */}
        <div className="pd-card min-w-0 overflow-hidden rounded-[var(--radius-xl)]">
          <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <h2 className="pd-section-title">
                  Priority queue
                </h2>
              </div>

              <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
                Conversations that need your team's attention
              </p>
            </div>

            <Link
              to="/tickets"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[var(--brand)] transition-all hover:gap-2.5"
            >
              View all
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[var(--border)] bg-[var(--surface-muted)]/60 text-[11px] font-semibold uppercase tracking-[1px] text-[var(--text-muted)]">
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
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[12px] font-semibold text-[var(--text-secondary)]">
                          {conversation.initials}
                        </div>

                        <div className="min-w-0">
                          <Link
                            to="/inbox"
                            className="block truncate text-[13px] font-semibold text-[var(--text-primary)] transition hover:text-[var(--brand)] sm:text-[12px]"
                          >
                            {conversation.subject}
                          </Link>

                          <p className="mt-1 truncate text-[12px] text-[var(--text-muted)]">
                            {conversation.id} · {conversation.customer} · {conversation.channel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-1 text-[11px] font-semibold ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`whitespace-nowrap text-[12px] font-medium ${statusStyles[conversation.status]}`}
                      >
                        {conversation.status}
                      </span>
                    </td>

                    <td className="hidden px-3 py-4 lg:table-cell">
                      <span className="block truncate text-[12px] text-[var(--text-secondary)]">
                        {conversation.agent}
                      </span>
                    </td>

                    <td className="hidden px-5 py-4 text-right xl:table-cell">
                      <span className="whitespace-nowrap text-[12px] text-[var(--text-muted)]">
                        {conversation.updated}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-6">
            <p className="text-[12px] text-[var(--text-muted)]">
              Showing 4 priority conversations
            </p>

            <Link
              to="/tickets"
              className="text-[12px] font-semibold text-[var(--brand)] hover:underline"
            >
              All tickets
            </Link>
          </div>
        </div>

        {/* Team workload */}
        <aside className="pd-card min-w-0 rounded-[var(--radius-xl)] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[var(--accent)]" />
                <h2 className="pd-section-title">
                  Team workload
                </h2>
              </div>

              <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
                Active conversations by agent
              </p>
            </div>

            <span className="rounded-lg bg-[var(--surface-muted)] px-2 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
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
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[12px] font-semibold text-[var(--text-secondary)]">
                        {agent.initials}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-semibold text-[var(--text-primary)]">
                          {agent.name}
                        </p>
                        <p className="mt-1 truncate text-[12px] text-[var(--text-muted)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                        {agent.active}
                        <span className="ml-0.5 text-[12px] font-normal text-[var(--text-muted)]">
                          / {agent.capacity}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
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
            className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--brand)] transition-all hover:gap-2.5"
          >
            View team
            <ArrowRight size={13} />
          </Link>
        </aside>
      </section>

      {/* Conversation activity */}
      <section className="pd-card overflow-hidden rounded-[var(--radius-xl)]">
        <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-[var(--accent)]" />
              <h2 className="pd-section-title">
                Conversation volume
              </h2>
            </div>

            <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
              Incoming conversations over time
            </p>
          </div>

          <select
            value={range}
            onChange={(event) =>
              setRange(event.target.value as keyof typeof ticketData)
            }
            className="w-fit rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        <div className="border-t border-[var(--border)] px-3 pb-5 pt-4 sm:px-5">
          <div className="h-[250px] w-full">
            <Suspense fallback={<div className="pd-skeleton h-full w-full" />}>
              <VolumeChart data={ticketData[range]} />
            </Suspense>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              <span className="text-[12px] text-[var(--text-secondary)]">
                Incoming conversations
              </span>
            </div>

            <span className="text-[12px] text-[var(--text-muted)]">
              Sample analytics data
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
