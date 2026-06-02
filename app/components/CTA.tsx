import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="glass-strong relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10"
            aria-hidden
          />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Ready to build the future?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-zinc-400">
              Join thousands of developers using NexusAI to ship intelligent
              products faster.
            </p>
            <a
              href="#pricing"
              className="btn-glow mt-8 inline-block rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white"
            >
              Start building today
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
