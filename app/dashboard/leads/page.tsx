"use client";

import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { leads } from "../data/mock";
import { formatCurrency, parseCurrencyString } from "../lib/format";

const pipelineTotal = leads.reduce(
  (sum, lead) => sum + parseCurrencyString(lead.value),
  0
);

const statusStyles = {
  hot: "bg-red-500/15 text-red-400 ring-red-500/20",
  warm: "bg-amber-500/15 text-amber-400 ring-amber-500/20",
  cold: "bg-zinc-500/15 text-zinc-400 ring-zinc-500/20",
};

export default function LeadsPage() {
  const [filter, setFilter] = useState<"all" | "hot" | "warm" | "cold">("all");
  const [search, setSearch] = useState("");

  const filtered = leads.filter((lead) => {
    const matchStatus = filter === "all" || lead.status === filter;
    const matchSearch =
      search === "" ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <>
      <PageHeader
        title="Lead management"
        description="AI-scored prospects with enrichment and pipeline tracking."
        action={
          <button
            type="button"
            className="btn-glow rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-medium text-white"
          >
            + Add lead
          </button>
        }
      />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "hot", "warm", "cold"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-xl px-4 py-2 text-sm font-medium capitalize transition-all ${
                filter === f
                  ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white ring-1 ring-cyan-400/30"
                  : "glass text-zinc-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search leads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="glass w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none focus:ring-1 focus:ring-cyan-400/30 sm:max-w-xs"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-red-400">
            {leads.filter((l) => l.status === "hot").length}
          </p>
          <p className="text-xs text-zinc-500">Hot leads</p>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-amber-400">
            {leads.filter((l) => l.status === "warm").length}
          </p>
          <p className="text-xs text-zinc-500">Warm leads</p>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-white">
            {formatCurrency(pipelineTotal)}
          </p>
          <p className="text-xs text-zinc-500">Pipeline value</p>
        </div>
      </div>

      <div className="glass mt-6 overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-4 py-3 font-medium text-zinc-500 sm:px-6">Lead</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Source</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Status</th>
                <th className="px-4 py-3 font-medium text-zinc-500">AI Score</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Value</th>
                <th className="px-4 py-3 font-medium text-zinc-500">Updated</th>
                <th className="px-4 py-3 font-medium text-zinc-500 sm:px-6" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-white/5 transition-colors hover:bg-white/[0.02] last:border-0"
                >
                  <td className="px-4 py-4 sm:px-6">
                    <p className="font-medium text-white">{lead.name}</p>
                    <p className="text-xs text-zinc-500">{lead.email}</p>
                    <p className="text-xs text-zinc-600">{lead.company}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded-lg bg-white/5 px-2 py-1 text-xs text-zinc-400">
                      {lead.source}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ${statusStyles[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-zinc-300">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium text-white">{lead.value}</td>
                  <td className="px-4 py-4 text-zinc-500">{lead.updated}</td>
                  <td className="px-4 py-4 sm:px-6">
                    <button
                      type="button"
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-cyan-400 ring-1 ring-cyan-400/20 transition-colors hover:bg-cyan-400/10"
                    >
                      Contact
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-zinc-500">No leads match your filters.</p>
        )}
      </div>
    </>
  );
}
