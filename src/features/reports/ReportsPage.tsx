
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

const trendData: Record<Period, { label: string; received: number; resolved: number }[]> = {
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
  { name: "Resolved", value: 58, color: "#82977f" },
  { name: "Open", value: 24, color: "#c5a66b" },
  { name: "In Progress", value: 18, color: "#8795a3" },
];

const priorityData = [
  { name: "Urgent", value: 12 },
  { name: "High", value: 34 },
  { name: "Normal", value: 56 },
  { name: "Low", value: 21 },
];

const tooltipStyle = {
  border: "1px solid #e5e8e1",
  borderRadius: "8px",
  fontSize: "12px",
  backgroundColor: "#ffffff",
};

function MetricCard({
  label,
  value,
  change,
  positive,
  note,
  icon: Icon,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  note: string;
  icon: typeof Ticket;
}) {
  return (
    <div className="rounded-lg border border-[#e5e8e1] bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-[#78837a]">{label}</p>
        <Icon size={17} className="text-[#82917f]" />
      </div>

      <p className="mt-4 text-2xl font-semibold tabular-nums text-[#25352d]">
        {value}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span
          className={`flex items-center gap-0.5 text-[10px] font-medium ${
            positive ? "text-[#66836a]" : "text-[#a47758]"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          {change}
        </span>
        <span className="text-[10px] text-[#9aa29b]">{note}</span>
      </div>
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

  function exportReport() {
    const rows = [
      ["Agent", "Assigned tickets", "Resolved tickets"],
      ...agentData.map((agent) => [
        agent.name,
        String(agent.assigned),
        String(agent.resolved),
      ]),
    ];

    const csv = rows
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pulsedesk-agent-report.csv";
    link.click();

    URL.revokeObjectURL(url);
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
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-[#78837a]">
            Understand support performance and track team efficiency.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as Period)}
            className="rounded-md border border-[#e2e5dd] bg-white px-3 py-2.5 text-xs text-[#526057] outline-none focus:border-[#82977f]"
          >
            <option value="7 days">Last 7 days</option>
            <option value="30 days">Last 30 days</option>
            <option value="90 days">Last 90 days</option>
          </select>

          <button
            type="button"
            onClick={exportReport}
            className="flex items-center gap-2 rounded-md bg-[#243b32] px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#355345]"
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Tickets received"
          value={totalReceived.toLocaleString()}
          change="12.8%"
          positive={true}
          note="vs previous period"
          icon={Ticket}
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

      {/* Ticket trends */}
      <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
          <div>
            <h2 className="text-sm font-semibold text-[#354238]">
              Ticket volume
            </h2>
            <p className="mt-1 text-xs text-[#89928b]">
              Received and resolved tickets over time
            </p>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-[#78837a]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#82977f]" />
              Received
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#c5a66b]" />
              Resolved
            </span>
          </div>
        </div>

        <div className="mt-6 h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={currentTrend}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#edf0ea"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#929b93" }}
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#929b93" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="received"
                name="Received"
                stroke="#82977f"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#82977f" }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="resolved"
                name="Resolved"
                stroke="#c5a66b"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#c5a66b" }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Breakdown charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
          <div>
            <h2 className="text-sm font-semibold text-[#354238]">
              Ticket status breakdown
            </h2>
            <p className="mt-1 text-xs text-[#89928b]">
              Distribution across current ticket statuses
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
            <div className="h-[220px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={3}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              {statusData.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs text-[#647168]">
                      <span
                        className="h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#354238]">
                      {item.value}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef1eb]">
                    <div
                      className="h-full rounded-full"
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

        <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
          <div>
            <h2 className="text-sm font-semibold text-[#354238]">
              Tickets by priority
            </h2>
            <p className="mt-1 text-xs text-[#89928b]">
              Current distribution of ticket urgency
            </p>
          </div>

          <div className="mt-6 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={priorityData}
                layout="vertical"
                margin={{ top: 0, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#edf0ea"
                  strokeDasharray="3 3"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#929b93" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={65}
                  tick={{ fontSize: 11, fill: "#78837a" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="value"
                  name="Tickets"
                  fill="#82977f"
                  radius={[0, 4, 4, 0]}
                  barSize={19}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Agent performance */}
      <section className="overflow-hidden rounded-lg border border-[#e5e8e1] bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-[#edf0ea] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-semibold text-[#354238]">
              Agent performance
            </h2>
            <p className="mt-1 text-xs text-[#89928b]">
              Assigned versus resolved tickets by team member
            </p>
          </div>
          <span className="text-[10px] text-[#929b93]">
            Sample performance data
          </span>
        </div>

        <div className="h-[290px] w-full p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={agentData}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#edf0ea"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#929b93" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#929b93" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend
                wrapperStyle={{
                  fontSize: "11px",
                  color: "#78837a",
                  paddingTop: "12px",
                }}
              />
              <Bar
                dataKey="assigned"
                name="Assigned"
                fill="#c5a66b"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
              <Bar
                dataKey="resolved"
                name="Resolved"
                fill="#82977f"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Report note */}
      <div className="flex items-start gap-3 rounded-lg border border-[#e5e8e1] bg-[#fafbf8] p-4">
        <MessageSquare size={16} className="mt-0.5 shrink-0 text-[#82917f]" />
        <div>
          <p className="text-xs font-medium text-[#526057]">
            About these reports
          </p>
          <p className="mt-1 text-xs leading-5 text-[#89928b]">
            This prototype uses sample analytics data. Metrics and charts
            demonstrate the reporting experience and are not yet connected
            to live ticket records.
          </p>
        </div>
      </div>
    </div>
  );
}
