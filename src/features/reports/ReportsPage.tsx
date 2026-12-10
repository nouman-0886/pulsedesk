
import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Clock3,
  Download,
  MessageSquare,
  Target,
  Ticket,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Period = "7 days" | "30 days" | "90 days";

const trendData: Record<
  Period,
  { label: string; received: number; resolved: number }[]
> = {
  "7 days": [
    { label: "Mon", received: 42, resolved: 35 },
    { label: "Tue", received: 56, resolved: 44 },
    { label: "Wed", received: 48, resolved: 41 },
    { label: "Thu", received: 69, resolved: 53 },
    { label: "Fri", received: 61, resolved: 57 },
    { label: "Sat", received: 38, resolved: 32 },
    { label: "Sun", received: 45, resolved: 39 },
  ],
  "30 days": [
    { label: "Week 1", received: 210, resolved: 184 },
    { label: "Week 2", received: 248, resolved: 220 },
    { label: "Week 3", received: 226, resolved: 201 },
    { label: "Week 4", received: 284, resolved: 253 },
  ],
  "90 days": [
    { label: "Oct", received: 820, resolved: 746 },
    { label: "Nov", received: 940, resolved: 861 },
    { label: "Dec", received: 1060, resolved: 978 },
  ],
};

const agentData = [
  { name: "Jordan", assigned: 48, resolved: 42 },
  { name: "Sarah", assigned: 39, resolved: 35 },
  { name: "Alex", assigned: 34, resolved: 29 },
  { name: "Emily", assigned: 28, resolved: 25 },
  { name: "Michael", assigned: 31, resolved: 27 },
];

const statusData = [
  { name: "Resolved", value: 58, color: "var(--success)" },
  { name: "Open", value: 24, color: "var(--accent)" },
  { name: "In Progress", value: 18, color: "var(--info)" },
];

const priorityData = [
  { name: "Urgent", value: 12, color: "var(--accent)" },
  { name: "High", value: 34, color: "var(--warning)" },
  { name: "Normal", value: 56, color: "var(--success)" },
  { name: "Low", value: 21, color: "var(--info)" },
];

const tooltipStyle = {
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
  backgroundColor: "var(--surface-raised)",
  color: "var(--text-primary)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
};

const axisStyle = {
  fontSize: 11,
  fill: "var(--text-muted)",
};

function MetricCard({
  label,
  value,
  change,
  positive,
  note,
  icon: Icon,
  featured = false,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  note: string;
  icon: typeof Ticket;
  featured?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        featured
          ? "pd-hero-surface"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
    >
      <div className="flex items-center justify-between">
        <p
          className={`text-xs font-medium ${
            featured ? "text-white/70" : "text-[var(--text-secondary)]"
          }`}
        >
          {label}
        </p>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
            featured
              ? "bg-white/10 text-white"
              : "bg-[var(--surface-muted)] text-[var(--brand)]"
          }`}
        >
          <Icon size={17} />
        </div>
      </div>

      <p
        className={`mt-5 text-3xl font-semibold tracking-tight tabular-nums ${
          featured ? "text-white" : "text-[var(--text-primary)]"
        }`}
      >
        {value}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[12px] font-semibold ${
            featured
              ? "bg-white/10 text-white"
              : positive
                ? "bg-[var(--success-soft)] text-[var(--success)]"
                : "bg-[var(--accent-soft)] text-[var(--accent)]"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          {change}
        </span>

        <span
          className={`text-[12px] ${
            featured ? "text-white/60" : "text-[var(--text-muted)]"
          }`}
        >
          {note}
        </span>
      </div>
    </div>
  );
}

function ChartHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-sm font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>("30 days");

  const currentTrend = useMemo(() => trendData[period], [period]);

  const totalReceived = currentTrend.reduce(
    (total, item) => total + item.received,
    0,
  );

  const totalResolved = currentTrend.reduce(
    (total, item) => total + item.resolved,
    0,
  );

  const resolutionRate = Math.round(
    (totalResolved / Math.max(totalReceived, 1)) * 100,
  );

  const exportReport = () => {
    const rows = [
      ["PulseDesk - Support Performance Report"],
      ["Selected period", period],
      [],
      ["Ticket volume"],
      ["Period", "Received", "Resolved"],
      ...currentTrend.map((item) => [
        item.label,
        String(item.received),
        String(item.resolved),
      ]),
      [],
      ["Ticket status"],
      ["Status", "Percentage"],
      ...statusData.map((item) => [
        item.name,
        `${item.value}%`,
      ]),
      [],
      ["Ticket priority"],
      ["Priority", "Tickets"],
      ...priorityData.map((item) => [
        item.name,
        String(item.value),
      ]),
      [],
      ["Agent performance"],
      ["Agent", "Assigned tickets", "Resolved tickets"],
      ...agentData.map((agent) => [
        agent.name,
        String(agent.assigned),
        String(agent.resolved),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) => {
            const value = String(cell ?? "");
            return `"${value.replace(/"/g, '""')}"`;
          })
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `pulsedesk-report-${period.replace(" ", "-")}.csv`;
    link.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-7 pb-10 pd-page-enter">
      {/* Page header */}
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-[var(--text-muted)]">
            Workspace <span className="mx-1">/</span> Insights
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Reports & Analytics
            </h1>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
              Performance overview
            </span>
          </div>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
            Monitor support activity, understand team performance and identify
            operational trends.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="report-period">
            Report period
          </label>
          <select
            id="report-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value as Period)}
            className="min-h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)]"
          >
            <option value="7 days">Last 7 days</option>
            <option value="30 days">Last 30 days</option>
            <option value="90 days">Last 90 days</option>
          </select>

          <button
            type="button"
            onClick={exportReport}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg pd-button pd-button-primary px-4 py-2 text-xs font-medium text-[var(--text-inverse)] transition active:scale-[0.98]"
          >
            <Download size={15} />
            Export report
          </button>
        </div>
      </header>

      {/* Reporting period */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--border)] py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="text-xs font-medium text-[var(--text-primary)]">
            Reporting period: {period}
          </span>
        </div>
        <span className="text-[12px] text-[var(--text-muted)]">
          Illustrative sample data
        </span>
      </div>

      {/* Metrics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <ChartHeading
            eyebrow="At a glance"
            title="Support performance"
            description="Key indicators for the selected period."
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Tickets received"
            value={totalReceived.toLocaleString()}
            change="12.8%"
            positive={true}
            note="vs previous period"
            icon={Ticket}
            featured={true}
          />
          <MetricCard
            label="Tickets resolved"
            value={totalResolved.toLocaleString()}
            change="8.4%"
            positive={true}
            note="vs previous period"
            icon={Target}
          />
          <MetricCard
            label="Resolution rate"
            value={`${resolutionRate}%`}
            change="3.2%"
            positive={true}
            note="vs previous period"
            icon={BarChart3}
          />
          <MetricCard
            label="Avg. first response"
            value="18 min"
            change="6.5%"
            positive={true}
            note="faster than before"
            icon={Clock3}
          />
        </div>
      </section>

      {/* Ticket volume */}
      <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <ChartHeading
            eyebrow="Activity"
            title="Ticket volume"
            description="Compare incoming requests with resolved tickets."
          />

          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--success)]" />
              Received
            </span>
            <span className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              Resolved
            </span>
          </div>
        </div>

        <div className="mt-7 h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={currentTrend}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="3 5"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={axisStyle}
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis
                tick={axisStyle}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="received"
                name="Received"
                stroke="var(--success)"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "var(--success)", strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                animationDuration={700}
              />
              <Line
                type="monotone"
                dataKey="resolved"
                name="Resolved"
                stroke="var(--accent)"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "var(--accent)", strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                animationDuration={700}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
          <p className="text-xs text-[var(--text-secondary)]">
            {totalReceived.toLocaleString()} tickets received
          </p>
          <p className="text-xs font-medium text-[var(--brand)]">
            {totalResolved.toLocaleString()} resolved
          </p>
        </div>
      </section>

      {/* Distribution charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Status breakdown */}
        <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <ChartHeading
            eyebrow="Distribution"
            title="Ticket status breakdown"
            description="Share of tickets across different statuses."
          />

          <div className="mt-5 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_1fr]">
            <div className="relative h-[220px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={88}
                    paddingAngle={4}
                    stroke="none"
                    animationDuration={700}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => [`${value}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold text-[var(--text-primary)]">
                  100%
                </span>
                <span className="text-[12px] text-[var(--text-muted)]">
                  Distribution
                </span>
              </div>
            </div>

            <div className="space-y-5">
              {statusData.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span
                        className="h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                      {item.value}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Priority breakdown */}
        <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <ChartHeading
            eyebrow="Workload"
            title="Tickets by priority"
            description="Understand the distribution of ticket urgency."
          />

          <div className="mt-5 h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={priorityData}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="3 5"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={axisStyle}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={65}
                  tick={axisStyle}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="value"
                  name="Tickets"
                  radius={[0, 5, 5, 0]}
                  barSize={20}
                  animationDuration={700}
                >
                  {priorityData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-3">
            <span className="text-xs text-[var(--text-secondary)]">
              Total priority records
            </span>
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              {priorityData.reduce((sum, item) => sum + item.value, 0)}
            </span>
          </div>
        </section>
      </div>

      {/* Agent performance */}
      <section className="pd-surface overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:px-6">
          <ChartHeading
            eyebrow="Team insights"
            title="Agent performance"
            description="Assigned versus resolved tickets by team member."
          />
          <span className="w-fit rounded-md bg-[var(--surface-muted)] px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)]">
            Sample performance data
          </span>
        </div>

        <div className="h-[310px] w-full p-4 sm:p-5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={agentData}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              barGap={7}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="3 5"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={axisStyle}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis
                tick={axisStyle}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend
                wrapperStyle={{
                  fontSize: "11px",
                  color: "var(--text-secondary)",
                  paddingTop: "16px",
                }}
              />
              <Bar
                dataKey="assigned"
                name="Assigned"
                fill="var(--warning)"
                radius={[5, 5, 0, 0]}
                barSize={20}
                animationDuration={700}
              />
              <Bar
                dataKey="resolved"
                name="Resolved"
                fill="var(--success)"
                radius={[5, 5, 0, 0]}
                barSize={20}
                animationDuration={700}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] border-t border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:px-6">
            <p className="text-[12px] text-[var(--text-muted)]">
              Team members
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              {agentData.length}
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-[12px] text-[var(--text-muted)]">
              Assigned tickets
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              {agentData.reduce((sum, agent) => sum + agent.assigned, 0)}
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-[12px] text-[var(--text-muted)]">
              Resolved by team
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              {agentData.reduce((sum, agent) => sum + agent.resolved, 0)}
            </p>
          </div>
        </div>
      </section>

      {/* Insight note */}
      <section className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 sm:p-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--brand)]">
          <TrendingUp size={17} />
        </div>
        <div>
          <p className="text-xs font-semibold text-[var(--text-primary)]">
            About these reports
          </p>
          <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
            PulseDesk currently uses illustrative sample data. Ticket trends
            and summary metrics respond to the selected period, while status,
            priority and agent breakdowns are demonstration datasets. Live
            reporting will require connecting these charts to ticket records
            and backend analytics.
          </p>
        </div>
      </section>

      <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)]">
        <MessageSquare size={13} />
        <span>PulseDesk Analytics · Demonstration workspace</span>
      </div>
    </div>
  );
}
