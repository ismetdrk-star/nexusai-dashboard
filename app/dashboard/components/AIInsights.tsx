"use client";

import { aiInsights } from "../data/mock";

const typeConfig = {
  opportunity: {
    icon: "↗",
    color: "from-cyan-500/20 to-cyan-500/5",
    ring: "ring-cyan-400/30",
    badge: "bg-cyan-500/15 text-cyan-400",
    label: "Opportunity",
  },
  alert: {
    icon: "!",
    color: "from-amber-500/20 to-amber-500/5",
    ring: "ring-amber-400/30",
    badge: "bg-amber-500/15 text-amber-400",
    label: "Alert",
  },
  growth: {
    icon: "★",
    color: "from-emerald-500/20 to-emerald-500/5",
    ring: "ring-emerald-400/30",
    badge: "bg-emerald-500/15 text-emerald-400",
    label: "Growth",
  },
  optimization: {
    icon: "⚡",
    color: "from-violet-500/20 to-violet-500/5",
    ring: "ring-violet-400/30",
    badge: "bg-violet-500/15 text-violet-400",
    label: "Optimize",
  },
};

export function AIInsights() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {aiInsights.map((insight, i) => {
        const config = typeConfig[insight.type];
        return (
          <article
            key={insight.id}
            className={`ai-insight-card glass card-hover rounded-2xl p-5 ring-1 ${config.ring}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div
              className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${config.color} pointer-events-none`}
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold ${config.badge}`}
                >
                  {config.icon}
                </span>
                <span className="text-xs font-medium text-zinc-500">
                  {insight.confidence}% conf.
                </span>
              </div>
              <span className={`mt-3 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${config.badge}`}>
                {config.label}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-white leading-snug">
                {insight.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                {insight.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-lg font-bold text-gradient">{insight.metric}</span>
                <span
                  className={`text-[10px] font-medium uppercase ${
                    insight.impact === "high" ? "text-emerald-400" : "text-zinc-500"
                  }`}
                >
                  {insight.impact} impact
                </span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
