"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer } from "../ChartContainer";
import { formatNumber } from "../../lib/format";
import { hourlyActivityData, userActivityData } from "../../data/mock";
import { chartAnimation, chartAnimationSlow, tooltipStyle } from "./chartConfig";

export function UserActivityChart() {
  const uid = useId().replace(/:/g, "");

  return (
    <ChartContainer height={280}>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={userActivityData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`usersGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`sessionsGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
            tickFormatter={(v) => `${(Number(v) / 1000).toFixed(1)}k`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(v, name) => [formatNumber(Number(v ?? 0)), String(name)]}
          />
          <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} iconType="circle" />
          <Area
            type="monotone"
            dataKey="activeUsers"
            name="Active users"
            stroke="#a78bfa"
            strokeWidth={2}
            fill={`url(#usersGrad-${uid})`}
            {...chartAnimationSlow}
          />
          <Area
            type="monotone"
            dataKey="sessions"
            name="Sessions"
            stroke="#22d3ee"
            strokeWidth={2}
            fill={`url(#sessionsGrad-${uid})`}
            {...chartAnimationSlow}
            animationBegin={300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function HourlyActivityChart() {
  const uid = useId().replace(/:/g, "");

  return (
    <ChartContainer height={200}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={hourlyActivityData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`hourlyBar-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 10 }}
          />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 10 }} />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(v) => [formatNumber(Number(v ?? 0)), "Users online"]}
          />
          <Bar
            dataKey="users"
            fill={`url(#hourlyBar-${uid})`}
            radius={[6, 6, 0, 0]}
            maxBarSize={32}
            {...chartAnimation}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
