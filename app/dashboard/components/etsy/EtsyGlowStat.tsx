"use client";

import { useEffect, useState } from "react";

type EtsyGlowStatProps = {
  label: string;
  value: string;
  sub?: string;
  accent?: "emerald" | "cyan" | "violet" | "amber";
  delay?: number;
};

const accents = {
  emerald: {
    ring: "hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]",
    glow: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    dot: "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]",
  },
  cyan: {
    ring: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    dot: "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]",
  },
  violet: {
    ring: "hover:shadow-[0_0_40px_rgba(167,139,250,0.15)]",
    glow: "from-violet-500/20 via-violet-500/5 to-transparent",
    dot: "bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.6)]",
  },
  amber: {
    ring: "hover:shadow-[0_0_40px_rgba(251,191,36,0.12)]",
    glow: "from-amber-500/20 via-amber-500/5 to-transparent",
    dot: "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]",
  },
};

export function EtsyGlowStat({
  label,
  value,
  sub,
  accent = "emerald",
  delay = 0,
}: EtsyGlowStatProps) {
  const [visible, setVisible] = useState(false);
  const style = accents[accent];

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={`etsy-glow-stat group relative overflow-hidden rounded-2xl p-5 ring-1 ring-white/10 transition-all duration-500 ${style.ring} ${
        visible ? "etsy-glow-stat-visible" : "opacity-0 translate-y-3"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-80`}
      />
      <div className="etsy-glow-stat-shimmer pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {value}
          </p>
          {sub && <p className="mt-1 text-xs text-zinc-500">{sub}</p>}
        </div>
        <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
      </div>
    </div>
  );
}
