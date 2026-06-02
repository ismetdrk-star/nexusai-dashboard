"use client";

import type { EtsyNiche } from "../../data/mock";

function difficultyLabel(score: number): { text: string; color: string } {
  if (score <= 35) return { text: "Easy entry", color: "text-emerald-400" };
  if (score <= 55) return { text: "Moderate", color: "text-cyan-400" };
  if (score <= 70) return { text: "Challenging", color: "text-amber-400" };
  return { text: "Saturated", color: "text-red-400" };
}

function DifficultyMeter({ score, size = "md" }: { score: number; size?: "sm" | "md" }) {
  const { text, color } = difficultyLabel(score);
  const h = size === "sm" ? "h-1.5" : "h-2";

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${color}`}>{text}</span>
        <span className="font-mono text-xs font-bold text-white">{score}</span>
      </div>
      <div className={`mt-1.5 overflow-hidden rounded-full bg-white/5 ${h}`}>
        <div
          className={`${h} rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 transition-all duration-700`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export function NicheDifficultyOverview({ niches }: { niches: EtsyNiche[] }) {
  const sorted = [...niches].sort((a, b) => a.difficulty - b.difficulty).slice(0, 4);

  return (
    <div className="space-y-4">
      {sorted.map((niche) => (
        <div
          key={niche.keyword}
          className="etsy-difficulty-row group rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5 transition-all duration-300 hover:bg-white/[0.05] hover:ring-emerald-400/20"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-medium text-white">{niche.keyword}</p>
            <span className="shrink-0 text-xs text-emerald-400">{niche.trend}</span>
          </div>
          <div className="mt-3">
            <DifficultyMeter score={niche.difficulty} size="sm" />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-zinc-600">
            <span>Saturation {niche.saturation}%</span>
            <span className="text-zinc-500">{niche.estRevenue}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DifficultyBadge({ score }: { score: number }) {
  const { text, color } = difficultyLabel(score);
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center ring-1 ring-white/10">
        <span className={`font-mono text-xs font-bold ${color}`}>{score}</span>
      </div>
      <span className={`text-xs font-medium ${color}`}>{text}</span>
    </div>
  );
}

export { DifficultyMeter };
