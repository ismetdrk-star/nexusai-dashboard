"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer } from "../ChartContainer";
import { formatCurrency } from "../../lib/format";
import { revenueData } from "../../data/mock";
import { chartAnimationSlow, tooltipStyle } from "./chartConfig";

export function RevenueChart() {
  const uid = useId().replace(/:/g, "");

  return (
    <ChartContainer height={300}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={revenueData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`revenueGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
            tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#a1a1aa" }}
            formatter={(val, name) => [
              formatCurrency(Number(val ?? 0)),
              name === "mrr" ? "MRR" : "Revenue",
            ]}
            cursor={{ stroke: "rgba(34, 211, 238, 0.3)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#22d3ee"
            strokeWidth={2.5}
            fill={`url(#revenueGrad-${uid})`}
            {...chartAnimationSlow}
          />
          <Area
            type="monotone"
            dataKey="mrr"
            stroke="#a78bfa"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="transparent"
            {...chartAnimationSlow}
            animationBegin={200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
