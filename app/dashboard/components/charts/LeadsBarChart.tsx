"use client";

import { useId } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer } from "../ChartContainer";
import { formatNumber } from "../../lib/format";
import { revenueData } from "../../data/mock";
import { chartAnimation, tooltipStyle } from "./chartConfig";

export function LeadsBarChart() {
  const uid = useId().replace(/:/g, "");

  return (
    <ChartContainer height={260}>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={revenueData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`leadsBar-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
          />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#71717a", fontSize: 11 }} />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(v) => [formatNumber(Number(v ?? 0)), "Leads"]}
          />
          <Bar
            dataKey="leads"
            fill={`url(#leadsBar-${uid})`}
            radius={[8, 8, 0, 0]}
            maxBarSize={36}
            {...chartAnimation}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
