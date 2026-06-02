"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer } from "../ChartContainer";
import { formatNumber } from "../../lib/format";
import { etsyTrendData } from "../../data/mock";
import { chartAnimationSlow, tooltipStyle } from "./chartConfig";

export function EtsyTrendChart() {
  const uid = useId().replace(/:/g, "");

  return (
    <ChartContainer height={300}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={etsyTrendData} margin={{ top: 12, right: 12, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id={`etsySearch-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`etsySales-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 6" vertical={false} />
          <XAxis
            dataKey="week"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11 }}
            tickFormatter={(v) => formatNumber(Number(v))}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(v, name) => [
              formatNumber(Number(v ?? 0)),
              name === "searches" ? "Searches" : "Est. sales",
            ]}
            cursor={{
              stroke: "rgba(34, 211, 238, 0.25)",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 16 }}
            iconType="circle"
            formatter={(value) => (
              <span style={{ color: "#a1a1aa" }}>{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey="searches"
            name="Searches"
            stroke="#22d3ee"
            strokeWidth={2.5}
            fill={`url(#etsySearch-${uid})`}
            activeDot={{
              r: 5,
              fill: "#22d3ee",
              stroke: "#fff",
              strokeWidth: 2,
            }}
            {...chartAnimationSlow}
          />
          <Area
            type="monotone"
            dataKey="sales"
            name="Est. sales"
            stroke="#34d399"
            strokeWidth={2.5}
            fill={`url(#etsySales-${uid})`}
            activeDot={{
              r: 5,
              fill: "#34d399",
              stroke: "#fff",
              strokeWidth: 2,
            }}
            {...chartAnimationSlow}
            animationBegin={200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
