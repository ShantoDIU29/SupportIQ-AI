
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, ChevronDown } from "lucide-react";

const weeklyData = [
  { day: "Mon", conversations: 120, resolved: 95, human: 25 },
  { day: "Tue", conversations: 180, resolved: 145, human: 35 },
  { day: "Wed", conversations: 150, resolved: 118, human: 32 },
  { day: "Thu", conversations: 240, resolved: 195, human: 45 },
  { day: "Fri", conversations: 200, resolved: 160, human: 40 },
  { day: "Sat", conversations: 290, resolved: 235, human: 55 },
  { day: "Sun", conversations: 250, resolved: 205, human: 45 },
];

const monthlyData = [
  { day: "Week 1", conversations: 720, resolved: 580, human: 140 },
  { day: "Week 2", conversations: 850, resolved: 690, human: 160 },
  { day: "Week 3", conversations: 780, resolved: 630, human: 150 },
  { day: "Week 4", conversations: 980, resolved: 800, human: 180 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
      <p className="mb-2 text-xs font-bold text-slate-700">{label}</p>

      {payload.map((item) => (
        <div
          key={item.dataKey}
          className="flex items-center justify-between gap-5 py-1"
        >
          <span className="text-xs text-slate-500">{item.name}</span>
          <span className="text-xs font-bold text-slate-900">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function AnalyticsChart() {
  const [period, setPeriod] = useState("7 days");

  const chartData = period === "30 days" ? monthlyData : weeklyData;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold text-slate-900">
              Conversation Analytics
            </h2>
            <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
              <TrendingUp size={12} className="mr-1 inline" />
              Growing
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-400">
            Track your customer support performance.
          </p>
        </div>

        <div className="relative">
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-9 text-xs font-semibold text-slate-600 outline-none transition focus:border-indigo-300"
          >
            <option value="7 days">Last 7 days</option>
            <option value="30 days">Last 30 days</option>
          </select>

          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-7 flex flex-wrap items-center gap-5">
        {[
          { label: "Conversations", color: "bg-indigo-500" },
          { label: "AI Resolved", color: "bg-emerald-500" },
          { label: "Human Support", color: "bg-amber-400" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
            <span className="text-xs font-medium text-slate-500">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="mt-6 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="conversationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              dy={12}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="conversations"
              name="Conversations"
              stroke="#6366f1"
              strokeWidth={3}
              fill="url(#conversationGradient)"
              activeDot={{ r: 6 }}
            />

            <Area
              type="monotone"
              dataKey="resolved"
              name="AI Resolved"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#resolvedGradient)"
              activeDot={{ r: 5 }}
            />

            <Area
              type="monotone"
              dataKey="human"
              name="Human Support"
              stroke="#f59e0b"
              strokeWidth={2}
              fill="transparent"
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default AnalyticsChart;
