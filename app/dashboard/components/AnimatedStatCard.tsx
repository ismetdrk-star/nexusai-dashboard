"use client";

import { useEffect, useId, useRef, useState } from "react";
import { formatNumber } from "../lib/format";

type AnimatedStatCardProps = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: string;
  positive?: boolean;
  sparkline?: number[];
  delay?: number;
  decimals?: number;
};

export function AnimatedStatCard({
  label,
  value,
  prefix = "",
  suffix = "",
  change,
  positive = true,
  sparkline,
  delay = 0,
  decimals = 0,
}: AnimatedStatCardProps) {
  const [display, setDisplay] = useState(0);
  const [displayDecimal, setDisplayDecimal] = useState(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );
  const [mounted, setMounted] = useState(false);
  const gradientId = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!mounted) return;

    const duration = 1200;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      if (decimals > 0) {
        setDisplayDecimal(current.toFixed(decimals));
      } else {
        setDisplay(Math.round(current));
      }
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, mounted, decimals]);

  const maxSpark = sparkline ? Math.max(...sparkline, 1) : 1;
  const formattedValue =
    decimals > 0 ? displayDecimal : formatNumber(display);

  return (
    <div
      ref={ref}
      className={`saas-stat-card transition-all duration-700 ${
        mounted ? "saas-stat-visible" : "opacity-0 translate-y-4"
      }`}
      suppressHydrationWarning
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
      <div className="relative">
        <p className="text-sm font-medium text-zinc-500">{label}</p>
        <p
          className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl"
          suppressHydrationWarning
        >
          {prefix}
          {mounted ? formattedValue : decimals > 0 ? (0).toFixed(decimals) : "0"}
          {suffix}
        </p>
        {change && (
          <p
            className={`mt-1.5 text-xs font-semibold ${
              positive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {change}
          </p>
        )}
        {sparkline && mounted && (
          <svg
            className="mt-4 h-8 w-full"
            viewBox={`0 0 ${sparkline.length * 10} 32`}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <path
              d={sparkline
                .map((v, i) => {
                  const x = i * 10;
                  const y = 32 - (v / maxSpark) * 28;
                  return `${i === 0 ? "M" : "L"}${x},${y}`;
                })
                .join(" ")}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              className="sparkline-draw"
            />
            <path
              d={`${sparkline
                .map((v, i) => {
                  const x = i * 10;
                  const y = 32 - (v / maxSpark) * 28;
                  return `${i === 0 ? "M" : "L"}${x},${y}`;
                })
                .join(" ")} L${(sparkline.length - 1) * 10},32 L0,32 Z`}
              fill={`url(#${gradientId})`}
              className="sparkline-fill"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
