import { revenueStats } from "../data/mock";
import {
  formatCompactUsd,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "../lib/format";

const items = [
  {
    label: "MRR",
    value: formatCompactUsd(revenueStats.mrr),
    sub: "Monthly recurring",
  },
  {
    label: "ARR",
    value: formatCompactUsd(revenueStats.arr),
    sub: "Annual run rate",
  },
  {
    label: "Net revenue",
    value: formatCurrency(revenueStats.netRevenue),
    sub: "This month",
  },
  {
    label: "New customers",
    value: formatNumber(revenueStats.newCustomers),
    sub: "Closed won",
  },
  {
    label: "Expansion",
    value: formatCompactUsd(revenueStats.expansionRevenue),
    sub: "Upsell revenue",
  },
  {
    label: "Avg deal",
    value: formatCurrency(revenueStats.avgDealSize),
    sub: "Per customer",
  },
  {
    label: "LTV",
    value: formatCompactUsd(revenueStats.ltv),
    sub: "Lifetime value",
  },
  {
    label: "Churn",
    value: formatPercent(revenueStats.churnRate, 1),
    sub: "Monthly rate",
    warn: true,
  },
];

export function RevenueStats() {
  return (
    <div className="glow-panel glass glow-panel-cyan glow-panel-visible rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-white">Revenue statistics</h2>
          <p className="text-xs text-zinc-500">June 2026 · AI-enriched financial snapshot</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="saas-live-dot" />
          <span className="text-xs font-medium text-emerald-400">Live sync</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {items.map((item, i) => (
          <div
            key={item.label}
            className="revenue-stat-item rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/5 transition-all hover:ring-cyan-400/20"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              {item.label}
            </p>
            <p
              className={`mt-1 text-lg font-bold tabular-nums ${
                item.warn ? "text-amber-400" : "text-white"
              }`}
            >
              {item.value}
            </p>
            <p className="mt-0.5 text-[10px] text-zinc-600">{item.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-2 rounded-xl bg-gradient-to-r from-cyan-500/10 to-violet-500/10 px-4 py-3 ring-1 ring-cyan-400/10 sm:flex-row sm:items-center sm:gap-4">
        <span className="text-2xl font-bold text-gradient">
          +{formatPercent(revenueStats.growthPercent, 1)}
        </span>
        <p className="text-xs text-zinc-400">
          Total revenue{" "}
          <span className="font-medium text-white">
            {formatCompactUsd(revenueStats.totalRevenue)}
          </span>{" "}
          YTD · Refunds{" "}
          <span className="text-zinc-500">
            {formatCurrency(revenueStats.refunds)}
          </span>
        </p>
      </div>
    </div>
  );
}
