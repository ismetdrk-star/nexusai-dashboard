"use client";

import { useEffect, useState, type ReactNode } from "react";

type GlowPanelProps = {
  children: ReactNode;
  className?: string;
  glow?: "cyan" | "violet" | "emerald" | "none";
  delay?: number;
};

const glowClasses = {
  cyan: "glow-panel-cyan",
  violet: "glow-panel-violet",
  emerald: "glow-panel-emerald",
  none: "",
};

export function GlowPanel({
  children,
  className = "",
  glow = "cyan",
  delay = 0,
}: GlowPanelProps) {
  const [visible, setVisible] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) {
      setVisible(true);
      return;
    }
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={`glow-panel glass card-hover rounded-2xl ${glowClasses[glow]} ${
        visible ? "glow-panel-visible" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
