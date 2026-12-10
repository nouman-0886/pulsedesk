import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type VolumePoint = { day: string; conversations: number }

export default function VolumeChart({ data }: { data: VolumePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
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
              stopColor="var(--glow)"
              stopOpacity={0.3}
            />
            <stop
              offset="95%"
              stopColor="var(--glow)"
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
  )
}
