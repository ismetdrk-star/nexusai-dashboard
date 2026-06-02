export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-20 sm:px-6">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div
        className="orb orb-cyan -top-32 left-1/4 h-[420px] w-[420px]"
        aria-hidden
      />
      <div
        className="orb orb-violet top-1/3 -right-32 h-[380px] w-[380px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="animate-fade-up opacity-0-start mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-zinc-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          Now in public beta — v2.0 models live
        </div>

        <h1 className="animate-fade-up opacity-0-start animate-delay-100 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Intelligence that{" "}
          <span className="text-gradient">thinks ahead</span>
        </h1>

        <p className="animate-fade-up opacity-0-start animate-delay-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          NexusAI unifies reasoning, code, and multimodal understanding in one
          platform. Ship faster with agents that adapt to your workflow.
        </p>

        <div className="animate-fade-up opacity-0-start animate-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#pricing"
            className="btn-glow w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 px-8 py-3.5 text-center text-sm font-semibold text-white sm:w-auto"
          >
            Start free trial
          </a>
          <a
            href="#features"
            className="glass w-full rounded-2xl px-8 py-3.5 text-center text-sm font-medium text-zinc-200 transition-colors hover:bg-white/8 sm:w-auto"
          >
            Explore features
          </a>
        </div>

        <div className="animate-fade-up opacity-0-start animate-delay-400 mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {[
            { value: "99.9%", label: "Uptime SLA" },
            { value: "50ms", label: "Avg latency" },
            { value: "2M+", label: "API calls/day" },
            { value: "140+", label: "Languages" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl px-4 py-5">
              <div className="text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-zinc-500 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up opacity-0-start animate-delay-500 relative z-10 mx-auto mt-16 w-full max-w-5xl px-2">
        <div className="glass-strong overflow-hidden rounded-3xl p-1 shadow-2xl shadow-cyan-500/10 ring-1 ring-white/10">
          <div className="rounded-[22px] bg-zinc-950/80 p-4 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs text-zinc-600">
                nexus-agent — zsh
              </span>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-400 sm:text-sm">
              <code>
                <span className="text-violet-400">$</span> nexus run --task
                &quot;Analyze Q4 revenue trends&quot;
                {"\n"}
                <span className="text-cyan-400/90">→</span> Connecting to data
                warehouse...
                {"\n"}
                <span className="text-cyan-400/90">→</span> Running multi-step
                reasoning (4 agents)
                {"\n"}
                <span className="text-emerald-400/90">✓</span> Report ready —
                <span className="text-zinc-500"> 2.3s</span>
                {"\n\n"}
                <span className="text-zinc-500">
                  {"  "}Revenue up 23% YoY. Top segment: Enterprise API.
                </span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
