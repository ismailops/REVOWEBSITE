"use client";

import ScrollAnimation from "./ScrollAnimation";

const plans = [
  {
    name: "Diagnosis",
    price: "¥20",
    description: "Complete system scan and detailed report of all issues found.",
    features: ["80+ diagnostic checks", "Detailed issue report", "Fix recommendations", "No commitment required"],
  },
  {
    name: "Software Fix",
    price: "¥50–¥80",
    description: "OS optimization, driver fixes, malware removal, and configuration.",
    features: ["OS optimization", "Driver updates & fixes", "Malware & bloatware removal", "Performance tuning"],
    recommended: false,
  },
  {
    name: "VPN Setup",
    price: "¥60",
    description: "Stable VPN configuration for secure international access.",
    features: ["Cross-platform setup", "University network compatible", "Connection stability test", "Ongoing support"],
    recommended: false,
  },
  {
    name: "Cooling Fix",
    price: "¥80–¥120",
    description: "Thermal paste replacement, fan cleaning, and airflow optimization.",
    features: ["Thermal paste replacement", "Fan & vent cleaning", "Heat sink inspection", "Temperature stress test"],
    recommended: true,
  },
  {
    name: "Deep Recovery",
    price: "¥120–¥180",
    description: "Full system restoration with comprehensive performance tuning.",
    features: ["Full OS restore or clean install", "Complete driver setup", "Performance benchmarking", "30-day stability guarantee"],
    recommended: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Fixed pricing. No surprises.
          </h2>
          <p className="mt-3 max-w-lg text-lg text-muted">
            You see the issue and approve before any payment.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {plans.map((plan, i) => (
            <ScrollAnimation key={plan.name} delay={i * 0.08}>
              <div
                className={`relative flex flex-col rounded-xl border p-5 transition-all hover:border-gold-500/30 ${
                  plan.recommended
                    ? "border-gold-500/40 bg-gold-500/[0.03]"
                    : "border-border bg-card"
                }`}
              >
                {plan.recommended && (
                  <span className="mb-3 inline-block self-start rounded-full bg-gold-500/10 px-2.5 py-0.5 text-[10px] text-gold-400">
                    Most common
                  </span>
                )}
                <h3 className="text-xs font-medium uppercase tracking-wider text-muted">
                  {plan.name}
                </h3>
                <p className="mt-2 text-2xl font-light text-foreground">
                  {plan.price}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {plan.description}
                </p>
                <ul className="mt-4 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-muted">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold-500/60" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.4}>
          <p className="mt-8 text-center text-xs text-muted">
            No hidden cost. You approve the fix. We only charge for the work done.
          </p>
          <div className="mt-6 text-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white"
            >
              Check Your Laptop
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
