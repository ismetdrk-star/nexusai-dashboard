"use client";

import { etsyAIRecommendations } from "../../data/mock";

const typeStyles = {
  launch: {
    icon: "🚀",
    gradient: "from-emerald-500/25 to-cyan-500/10",
    ring: "ring-emerald-400/25",
    badge: "text-emerald-400 bg-emerald-500/15",
    label: "Launch",
  },
  pricing: {
    icon: "💎",
    gradient: "from-cyan-500/25 to-violet-500/10",
    ring: "ring-cyan-400/25",
    badge: "text-cyan-400 bg-cyan-500/15",
    label: "Pricing",
  },
  seo: {
    icon: "◎",
    gradient: "from-violet-500/25 to-fuchsia-500/10",
    ring: "ring-violet-400/25",
    badge: "text-violet-400 bg-violet-500/15",
    label: "SEO",
  },
  risk: {
    icon: "⚠",
    gradient: "from-amber-500/20 to-red-500/10",
    ring: "ring-amber-400/25",
    badge: "text-amber-400 bg-amber-500/15",
    label: "Risk",
  },
};

export function EtsyRecommendations() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {etsyAIRecommendations.map((rec, i) => {
        const s = typeStyles[rec.type];
        return (
          <article
            key={rec.id}
            className={`etsy-rec-card group relative overflow-hidden rounded-2xl p-5 ring-1 ${s.ring} transition-all duration-500 hover:-translate-y-1`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${s.gradient}`}
            />
            <div className="etsy-rec-glow pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60" />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-lg ring-1 ring-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  {s.icon}
                </span>
                <span className="text-[10px] font-medium text-zinc-500">
                  {rec.confidence}% AI confidence
                </span>
              </div>
              <span
                className={`mt-4 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.badge}`}
              >
                {s.label}
              </span>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-white">
                {rec.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                {rec.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-base font-bold text-gradient">{rec.metric}</span>
                <button
                  type="button"
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-cyan-400/30"
                >
                  {rec.cta} →
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
