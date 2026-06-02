"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartContainer } from "../ChartContainer";
import { channelData } from "../../data/mock";
import { chartAnimationSlow, tooltipStyle } from "./chartConfig";

export function ChannelPieChart() {
  return (
    <ChartContainer height={240} className="flex flex-col items-center justify-center sm:flex-row sm:gap-4">
      <div className="h-[240px] w-full min-w-0 flex-1">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={channelData}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={4}
              dataKey="value"
              {...chartAnimationSlow}
            >
              {channelData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`${value ?? 0}%`, "Share"]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex flex-wrap justify-center gap-3 px-2 pb-2 sm:flex-col sm:justify-center sm:pb-0">
        {channelData.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2 text-sm opacity-90 transition-opacity hover:opacity-100"
          >
            <span
              className="h-2.5 w-2.5 rounded-full shadow-[0_0_8px_currentColor]"
              style={{ backgroundColor: item.color, color: item.color }}
            />
            <span className="text-zinc-400">{item.name}</span>
            <span className="font-semibold text-white">{item.value}%</span>
          </li>
        ))}
      </ul>
    </ChartContainer>
  );
}
