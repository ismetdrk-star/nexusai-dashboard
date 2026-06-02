"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { GlowPanel } from "../components/GlowPanel";
import { EtsyTrendChart } from "../components/charts/EtsyTrendChart";
import { EtsyGlowStat } from "../components/etsy/EtsyGlowStat";
import { TrendHeatmap } from "../components/etsy/TrendHeatmap";
import { EtsyRecommendations } from "../components/etsy/EtsyRecommendations";
import { NicheDifficultyOverview } from "../components/etsy/NicheDifficulty";
import { KeywordOpportunityTable } from "../components/etsy/KeywordOpportunityTable";
import {
  etsyCompetitors,
  etsyNiches,
  etsyPageStats,
} from "../data/mock";
import { formatNumber } from "../lib/format";

export default function EtsyResearchPage() {
  const [query, setQuery] = useState("");

  const niches = useMemo(
    () =>
      etsyNiches.filter((n) =>
        query === "" ? true : n.keyword.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <div className="etsy-page relative">
      <div
        className="dashboard-orb orb-cyan -top-10 right-0 h-72 w-72 opacity-30"
        aria-hidden
      />
      <div
        className="dashboard-orb orb-violet bottom-40 -left-24 h-56 w-56 opacity-25"
        aria-hidden
      />

      <div className="relative z-10">
        <PageHeader
          title="Etsy research"
          description="AI-powered niche intelligence — trends, difficulty scoring, and keyword opportunities."
          action={
            <button
              type="button"
              className="btn-glow rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10"
            >
              Run AI scan
            </button>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <EtsyGlowStat
            label="Niches tracked"
            value={String(etsyPageStats.nichesTracked)}
            sub="+3 discovered this week"
            accent="emerald"
            delay={0}
          />
          <EtsyGlowStat
            label="Avg opportunity"
            value={String(etsyPageStats.avgOpportunity)}
            sub="AI composite score"
            accent="cyan"
            delay={80}
          />
          <EtsyGlowStat
            label="Peak heatmap"
            value={`${etsyPageStats.heatmapPeak}%`}
            sub="Max demand intensity"
            accent="violet"
            delay={160}
          />
          <EtsyGlowStat
            label="Avg difficulty"
            value={String(etsyPageStats.avgDifficulty)}
            sub="Lower = easier entry"
            accent="amber"
            delay={240}
          />
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 text-xs text-emerald-300">
              ✦
            </span>
            <h2 className="text-sm font-semibold text-white">AI recommendations</h2>
            <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-300">
              4 insights
            </span>
          </div>
          <EtsyRecommendations />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <GlowPanel glow="emerald" delay={100} className="xl:col-span-2 p-5 sm:p-6">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-semibold text-white">Niche trend analysis</h2>
                <p className="text-xs text-zinc-500">
                  Search volume vs estimated sales — digital planner bundle
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                +19% WoW
              </span>
            </div>
            <div className="mt-4 chart-enter">
              <EtsyTrendChart />
            </div>
          </GlowPanel>

          <GlowPanel glow="violet" delay={180} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Niche difficulty</h2>
            <p className="mb-4 text-xs text-zinc-500">Lowest barrier to entry — ranked by AI</p>
            <NicheDifficultyOverview niches={etsyNiches} />
          </GlowPanel>
        </div>

        <GlowPanel glow="cyan" delay={220} className="mt-6 p-5 sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-white">Trend heatmap</h2>
              <p className="text-xs text-zinc-500">
                Cross-niche search demand over 6 weeks — hover cells for intensity
              </p>
            </div>
            <p className="text-xs text-zinc-600">
              Top volume:{" "}
              <span className="font-medium text-cyan-400">
                {formatNumber(etsyPageStats.topVolume)}/mo
              </span>
            </p>
          </div>
          <TrendHeatmap />
        </GlowPanel>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <GlowPanel glow="emerald" delay={260} className="lg:col-span-2 p-5 sm:p-6">
            <KeywordOpportunityTable
              niches={niches}
              query={query}
              onQueryChange={setQuery}
            />
          </GlowPanel>

          <GlowPanel glow="violet" delay={300} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Top competitors</h2>
            <p className="mb-4 text-xs text-zinc-500">cottagecore embroidery niche</p>
            <ul className="space-y-3">
              {etsyCompetitors.map((shop, i) => (
                <li
                  key={shop.shop}
                  className="etsy-competitor-card group rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.05] hover:ring-emerald-400/20"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 text-xs font-bold text-emerald-400 ring-1 ring-white/10">
                        {i + 1}
                      </span>
                      <p className="font-medium text-white group-hover:text-emerald-300 transition-colors">
                        {shop.shop}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-amber-400">★ {shop.reviews}</span>
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-zinc-500">
                    <span>{formatNumber(shop.listings)} listings</span>
                    <span className="font-semibold text-emerald-400">{shop.monthly}</span>
                  </div>
                </li>
              ))}
            </ul>
          </GlowPanel>
        </div>

        <div className="etsy-cta-banner mt-8 overflow-hidden rounded-2xl p-6 sm:p-8">
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/80">
                Pro insight
              </p>
              <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                Launch{" "}
                <span className="text-gradient">cottagecore embroidery</span> this week
              </h3>
              <p className="mt-2 max-w-xl text-sm text-zinc-400">
                Difficulty 28 · Opportunity 94 · +31% trend. AI generated 12 listing titles and
                8 tag clusters ready to paste.
              </p>
            </div>
            <button
              type="button"
              className="btn-glow shrink-0 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 px-6 py-3 text-sm font-semibold text-white"
            >
              Generate listing pack
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
