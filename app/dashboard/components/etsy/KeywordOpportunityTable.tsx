"use client";

import type { EtsyNiche } from "../../data/mock";
import { formatNumber } from "../../lib/format";
import { DifficultyMeter } from "./NicheDifficulty";

const competitionStyles = {
  Low: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/20",
  Medium: "bg-amber-500/15 text-amber-400 ring-amber-500/20",
  High: "bg-red-500/15 text-red-400 ring-red-500/20",
};

function OpportunityRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 16;
  const offset = circumference - (score / 100) * circumference;
  const stroke =
    score >= 90 ? "#22d3ee" : score >= 80 ? "#a78bfa" : score >= 70 ? "#818cf8" : "#71717a";

  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      <svg className="-rotate-90" width="40" height="40" aria-hidden>
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="3"
        />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-bold text-white">{score}</span>
    </div>
  );
}

type KeywordOpportunityTableProps = {
  niches: EtsyNiche[];
  query: string;
  onQueryChange: (q: string) => void;
};

export function KeywordOpportunityTable({
  niches,
  query,
  onQueryChange,
}: KeywordOpportunityTableProps) {
  return (
    <div className="etsy-keyword-table">
      <div className="mb-6 flex flex-col gap-4 border-b border-white/5 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-white">Keyword opportunities</h2>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
              AI ranked
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            Difficulty, saturation, and opportunity scores — updated hourly
          </p>
        </div>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            type="search"
            placeholder="Search keywords..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="etsy-search w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-600 focus:border-cyan-400/30 focus:ring-2 focus:ring-cyan-400/10 sm:w-64"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] text-left text-sm">
          <thead>
            <tr className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
              <th className="pb-4 pr-4 font-medium">Keyword</th>
              <th className="pb-4 font-medium">Volume</th>
              <th className="pb-4 font-medium">Difficulty</th>
              <th className="pb-4 font-medium">Saturation</th>
              <th className="pb-4 font-medium">Competition</th>
              <th className="pb-4 font-medium">Trend</th>
              <th className="pb-4 font-medium">Est. revenue</th>
              <th className="pb-4 font-medium">Opportunity</th>
            </tr>
          </thead>
          <tbody>
            {niches.map((niche) => (
              <tr
                key={niche.keyword}
                className="etsy-table-row group border-t border-white/5 transition-colors duration-300"
              >
                <td className="py-4 pr-4">
                  <p className="font-medium text-white transition-colors group-hover:text-cyan-300">
                    {niche.keyword}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {niche.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-4 tabular-nums text-zinc-400">
                  {formatNumber(niche.volume)}
                </td>
                <td className="py-4 min-w-[140px]">
                  <DifficultyMeter score={niche.difficulty} size="sm" />
                </td>
                <td className="py-4">
                  <span className="font-mono text-xs text-zinc-400">{niche.saturation}%</span>
                </td>
                <td className="py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${competitionStyles[niche.competition]}`}
                  >
                    {niche.competition}
                  </span>
                </td>
                <td className="py-4">
                  <span
                    className={`font-semibold ${
                      niche.trendValue >= 20 ? "text-emerald-400" : "text-cyan-400"
                    }`}
                  >
                    {niche.trend}
                  </span>
                </td>
                <td className="py-4 text-zinc-300">{niche.estRevenue}</td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <OpportunityRing score={niche.score} />
                    <button
                      type="button"
                      className="opacity-0 rounded-lg px-2.5 py-1 text-xs font-medium text-cyan-400 ring-1 ring-cyan-400/20 transition-all duration-300 group-hover:opacity-100 hover:bg-cyan-400/10"
                    >
                      Analyze
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {niches.length === 0 && (
          <p className="py-16 text-center text-sm text-zinc-500">
            No keywords match your search.
          </p>
        )}
      </div>
    </div>
  );
}
