"use client";

import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { automations, automationLogs } from "../data/mock";
import { formatNumber } from "../lib/format";

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState(automations);

  const toggle = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, active: !w.active } : w))
    );
  };

  const activeCount = workflows.filter((w) => w.active).length;

  return (
    <>
      <PageHeader
        title="Automation"
        description="AI-powered workflows that run your business on autopilot."
        action={
          <button
            type="button"
            className="btn-glow rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-medium text-white"
          >
            + New workflow
          </button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-zinc-500">Active workflows</p>
          <p className="mt-1 text-3xl font-bold text-white">{activeCount}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-zinc-500">Total runs (30d)</p>
          <p className="mt-1 text-3xl font-bold text-white">1,816</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-zinc-500">Avg success rate</p>
          <p className="mt-1 text-3xl font-bold text-emerald-400">97.2%</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <h2 className="text-sm font-medium text-zinc-400">Workflows</h2>
          {workflows.map((workflow) => (
            <article
              key={workflow.id}
              className={`glass card-hover rounded-2xl p-5 transition-all ${
                !workflow.active ? "opacity-60" : ""
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-white">{workflow.name}</h3>
                    {workflow.active && (
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        Live
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-zinc-500">{workflow.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-500">
                    <span>
                      Runs: <span className="text-zinc-300">{formatNumber(workflow.runs)}</span>
                    </span>
                    <span>
                      Success:{" "}
                      <span className="text-zinc-300">
                        {workflow.success > 0 ? `${workflow.success}%` : "—"}
                      </span>
                    </span>
                    <span>
                      Last: <span className="text-zinc-300">{workflow.lastRun}</span>
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={workflow.active}
                  onClick={() => toggle(workflow.id)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    workflow.active
                      ? "bg-gradient-to-r from-cyan-500 to-violet-600"
                      : "bg-zinc-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      workflow.active ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div>
          <h2 className="mb-4 text-sm font-medium text-zinc-400">Activity log</h2>
          <div className="glass rounded-2xl p-4">
            <ul className="space-y-4">
              {automationLogs.map((log, i) => (
                <li
                  key={i}
                  className="flex gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-zinc-600">{log.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{log.workflow}</p>
                    <p className="text-xs text-zinc-500">{log.detail}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs capitalize ${
                      log.status === "success"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {log.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-strong mt-4 rounded-2xl p-5">
            <p className="text-sm font-medium text-white">AI suggestion</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              Enable CRM sync to reduce manual data entry by ~4 hours/week based on your lead
              volume.
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded-xl border border-cyan-400/30 py-2 text-xs font-medium text-cyan-400 transition-colors hover:bg-cyan-400/10"
            >
              Configure sync
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
