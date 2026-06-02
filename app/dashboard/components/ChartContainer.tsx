"use client";

import { useEffect, useState, type ReactNode } from "react";

type ChartContainerProps = {
  height: number;
  children: ReactNode;
  className?: string;
};

/**
 * Renders charts only after mount so Recharts gets stable dimensions
 * and avoids SSR/hydration layout warnings.
 */
export function ChartContainer({
  height,
  children,
  className = "",
}: ChartContainerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`w-full rounded-xl bg-white/[0.03] ${className}`}
        style={{ height }}
        aria-hidden
      />
    );
  }

  return (
    <div className={`w-full ${className}`} style={{ height }}>
      {children}
    </div>
  );
}
