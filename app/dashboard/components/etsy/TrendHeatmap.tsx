"use client";

import { Fragment } from "react";
import { etsyHeatmapRows, etsyHeatmapWeeks } from "../../data/mock";

function heatColor(value: number): string {
  if (value >= 85) return "rgba(52, 211, 153, 0.9)";
  if (value >= 70) return "rgba(34, 211, 238, 0.75)";
  if (value >= 55) return "rgba(167, 139, 250, 0.65)";
  if (value >= 40) return "rgba(99, 102, 241, 0.5)";
  return "rgba(63, 63, 70, 0.45)";
}

export function TrendHeatmap() {
  return (
    <div className="etsy-heatmap w-full overflow-x-auto">
      <div className="min-w-[520px]">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs text-zinc-500">Search demand intensity</p>
          <div className="flex items-center gap-2 text-[10px] text-zinc-600">
            <span>Low</span>
            <div className="flex h-2 w-24 overflow-hidden rounded-full">
              <span className="flex-1 bg-zinc-700" />
              <span className="flex-1 bg-indigo-500/60" />
              <span className="flex-1 bg-violet-500/70" />
              <span className="flex-1 bg-cyan-400/80" />
              <span className="flex-1 bg-emerald-400" />
            </div>
            <span>High</span>
          </div>
        </div>

        <div
          className="grid gap-1.5"
          style={{
            gridTemplateColumns: `minmax(120px, 1.4fr) repeat(${etsyHeatmapWeeks.length}, 1fr)`,
          }}
        >
          <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-600" />
          {etsyHeatmapWeeks.map((w) => (
            <div
              key={w}
              className="text-center text-[10px] font-medium text-zinc-500"
            >
              {w}
            </div>
          ))}

          {etsyHeatmapRows.map((row) => (
            <Fragment key={row.label}>
              <div
                className="flex items-center truncate pr-2 text-xs text-zinc-400"
                title={row.label}
              >
                {row.label}
              </div>
              {row.values.map((val, i) => (
                <div
                  key={`${row.label}-${etsyHeatmapWeeks[i]}`}
                  className="etsy-heatmap-cell group relative flex aspect-square min-h-[36px] items-center justify-center rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10"
                  style={{ backgroundColor: heatColor(val) }}
                  title={`${row.label} · ${etsyHeatmapWeeks[i]}: ${val}%`}
                >
                  <span className="text-[10px] font-semibold text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                    {val}
                  </span>
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
