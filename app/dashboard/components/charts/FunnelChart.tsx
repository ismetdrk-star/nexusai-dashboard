"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer } from "../ChartContainer";
import { formatNumber } from "../../lib/format";
import { funnelData } from "../../data/mock";
import { chartAnimation, tooltipStyle } from "./chartConfig";

const colors = ["#22d3ee", "#67e8f9", "#a78bfa", "#e879f9"];

export function FunnelChart() {
  return (
    <ChartContainer height={240}>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={funnelData}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="stage"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
            width={72}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(v) => [formatNumber(Number(v ?? 0)), "Count"]}
          />
          <Bar dataKey="count" radius={[0, 10, 10, 0]} barSize={32} {...chartAnimation}>
            {funnelData.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
