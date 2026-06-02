import { Reveal } from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "0",
    period: "forever",
    description: "For hobbyists and side projects exploring AI capabilities.",
    features: [
      "10K tokens / month",
      "Community support",
      "3 concurrent agents",
      "Standard models",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "49",
    period: "/ month",
    description: "For teams shipping production AI features at scale.",
    features: [
      "2M tokens / month",
      "Priority support",
      "Unlimited agents",
      "All models + vision",
      "Custom tools & MCP",
      "Analytics dashboard",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced security and SLA needs.",
    features: [
      "Unlimited tokens",
      "Dedicated success manager",
      "VPC & on-prem deploy",
      "SSO / SAML",
      "Custom SLAs",
      "Audit logs & compliance",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div
        className="orb orb-cyan bottom-0 right-1/4 h-72 w-72 opacity-50"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-violet-400/80">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Simple plans,{" "}
              <span className="text-gradient">infinite scale</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Start free, upgrade when you grow. No hidden fees, cancel anytime.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <article
                className={`card-hover relative flex h-full flex-col rounded-3xl p-8 ${
                  plan.highlighted
                    ? "glass-strong ring-1 ring-cyan-400/30 shadow-lg shadow-cyan-500/10"
                    : "glass"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  {plan.price !== "Custom" && (
                    <span className="text-sm text-zinc-500">$</span>
                  )}
                  <span className="text-4xl font-bold tracking-tight text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-zinc-500">{plan.period}</span>
                  )}
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-zinc-400"
                    >
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`mt-8 block rounded-2xl py-3 text-center text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "btn-glow bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                      : "glass text-zinc-200 hover:bg-white/8"
                  }`}
                >
                  {plan.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
