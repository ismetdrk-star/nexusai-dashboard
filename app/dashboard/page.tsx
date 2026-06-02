import { PageHeader } from "./components/PageHeader";
import { AnimatedStatCard } from "./components/AnimatedStatCard";
import { AIInsights } from "./components/AIInsights";
import { RevenueStats } from "./components/RevenueStats";
import { GlowPanel } from "./components/GlowPanel";
import { RevenueChart } from "./components/charts/RevenueChart";
import { LeadsBarChart } from "./components/charts/LeadsBarChart";
import { ChannelPieChart } from "./components/charts/ChannelPieChart";
import { FunnelChart } from "./components/charts/FunnelChart";
import { UserActivityChart, HourlyActivityChart } from "./components/charts/UserActivityChart";
import { leads, revenueData, revenueStats } from "./data/mock";
import Link from "next/link";

const sparkMrr = revenueData.slice(-8).map((d) => d.mrr);
const sparkLeads = revenueData.slice(-8).map((d) => d.leads);
const sparkRevenue = revenueData.slice(-8).map((d) => d.revenue);

export default function DashboardOverviewPage() {
  const hotLeads = leads.filter((l) => l.status === "hot").slice(0, 3);

  return (
    <div className="relative">
      <div className="dashboard-orb orb-cyan -top-20 right-0 h-80 w-80 opacity-40" aria-hidden />
      <div className="dashboard-orb orb-violet bottom-20 -left-20 h-64 w-64 opacity-30" aria-hidden />

      <div className="relative z-10 dashboard-section">
        <PageHeader
          title="Overview"
          description="Real-time analytics powered by AI — revenue, activity, and actionable insights."
          action={
            <button
              type="button"
              className="btn-glow rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-medium text-white transition-transform"
            >
              Export report
            </button>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatedStatCard
            label="Total revenue"
            value={revenueStats.totalRevenue}
            prefix="$"
            change={`+${revenueStats.growthPercent}% vs last period`}
            sparkline={sparkRevenue}
            delay={0}
          />
          <AnimatedStatCard
            label="MRR"
            value={revenueStats.mrr}
            prefix="$"
            change="+23.4% MoM"
            sparkline={sparkMrr}
            delay={80}
          />
          <AnimatedStatCard
            label="Active leads"
            value={214}
            change="+12 this week"
            sparkline={sparkLeads}
            delay={160}
          />
          <AnimatedStatCard
            label="Conversion rate"
            value={6.8}
            suffix="%"
            decimals={1}
            change="+0.4% vs May"
            delay={240}
          />
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-xs">
              ✦
            </span>
            <h2 className="text-sm font-semibold text-white">AI insights</h2>
            <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-medium text-cyan-400">
              4 new
            </span>
          </div>
          <AIInsights />
        </div>

        <div className="mt-8">
          <RevenueStats />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <GlowPanel glow="cyan" delay={100} className="lg:col-span-2 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-white">Revenue trend</h2>
                <p className="text-xs text-zinc-500">12 months · Revenue + MRR overlay</p>
              </div>
              <select className="glass rounded-lg px-3 py-1.5 text-xs text-zinc-400 outline-none transition-colors hover:ring-1 hover:ring-cyan-400/20">
                <option>12 months</option>
                <option>6 months</option>
              </select>
            </div>
            <div className="chart-enter">
              <RevenueChart />
            </div>
          </GlowPanel>

          <GlowPanel glow="violet" delay={200} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Lead sources</h2>
            <p className="mb-2 text-xs text-zinc-500">Channel distribution</p>
            <div className="chart-enter">
              <ChannelPieChart />
            </div>
          </GlowPanel>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <GlowPanel glow="violet" delay={150} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">User activity</h2>
            <p className="mb-4 text-xs text-zinc-500">Active users & sessions — last 7 days</p>
            <div className="chart-enter">
              <UserActivityChart />
            </div>
          </GlowPanel>

          <GlowPanel glow="cyan" delay={250} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Peak hours</h2>
            <p className="mb-4 text-xs text-zinc-500">Users online by time of day</p>
            <div className="chart-enter">
              <HourlyActivityChart />
            </div>
          </GlowPanel>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <GlowPanel glow="emerald" delay={200} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Monthly leads</h2>
            <p className="mb-4 text-xs text-zinc-500">Qualified leads acquired</p>
            <div className="chart-enter">
              <LeadsBarChart />
            </div>
          </GlowPanel>

          <GlowPanel glow="violet" delay={300} className="p-5 sm:p-6">
            <h2 className="font-semibold text-white">Conversion funnel</h2>
            <p className="mb-2 text-xs text-zinc-500">Visitor → customer journey</p>
            <div className="chart-enter">
              <FunnelChart />
            </div>
          </GlowPanel>
        </div>

        <GlowPanel glow="cyan" delay={350} className="mt-6 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-white">Hot leads</h2>
              <p className="text-xs text-zinc-500">Highest AI scores — act now</p>
            </div>
            <Link
              href="/dashboard/leads"
              className="text-sm text-cyan-400 transition-colors hover:text-cyan-300"
            >
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-xs text-zinc-500">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Company</th>
                  <th className="pb-3 font-medium">Score</th>
                  <th className="pb-3 font-medium">Value</th>
                </tr>
              </thead>
              <tbody>
                {hotLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.02] last:border-0"
                  >
                    <td className="py-3 font-medium text-white">{lead.name}</td>
                    <td className="py-3 text-zinc-400">{lead.company}</td>
                    <td className="py-3">
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.2)]">
                        {lead.score}
                      </span>
                    </td>
                    <td className="py-3 text-zinc-300">{lead.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlowPanel>
      </div>
    </div>
  );
}
