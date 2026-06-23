"use client";

import ScrollAnimation from "./ScrollAnimation";

const tiers = [
  {
    name: "System Diagnosis",
    price: "¥20",
    subtitle: "Find the exact issue before any fix",
    features: [
      "80-point diagnostic scan",
      "Hardware and software check",
      "Detailed issue report",
      "Fix recommendations with clear pricing",
      "No commitment required",
    ],
  },
  {
    name: "Stability Fix",
    price: "¥50–¥120",
    subtitle: "Resolve the issue. Restore performance.",
    features: [
      "Software optimization & driver fixes",
      "Malware and bloatware removal",
      "Cooling system cleaning",
      "VPN and connectivity setup",
      "Final performance verification",
    ],
    recommended: true,
  },
  {
    name: "Emergency Recovery",
    price: "¥120–¥180",
    subtitle: "Full system restoration for critical failures",
    features: [
      "Complete OS restore or clean install",
      "Full driver and software setup",
      "Performance benchmarking",
      "Data organization",
      "30-day stability guarantee",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            How it works
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            Diagnose first. Fix second.
            <br />
            <span className="font-medium text-foreground">Three service tiers.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Every service starts with a diagnosis. You see the issue and the price before any work begins.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <ScrollAnimation key={tier.name} delay={i * 0.12}>
              <div
                className={`relative flex flex-col rounded-xl border p-8 transition-all hover:border-gold-500/30 ${
                  tier.recommended
                    ? "border-gold-500/40 bg-gold-500/[0.02]"
                    : "border-border bg-card"
                }`}
              >
                {tier.recommended && (
                  <span className="mb-4 inline-block self-start rounded-full bg-gold-500/10 px-3 py-1 text-xs text-gold-400">
                    Most common
                  </span>
                )}
                <h3 className="text-lg font-medium text-foreground">{tier.name}</h3>
                <p className="mt-1 text-3xl font-light text-gold-400">{tier.price}</p>
                <p className="mt-2 text-sm text-muted">{tier.subtitle}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted">
                      <span className="mt-1.5 h-0.5 w-2 shrink-0 rounded-full bg-gold-500/60" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.4}>
          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gold-500 px-8 text-sm font-medium text-black transition-all hover:bg-gold-400"
            >
              Get Diagnosis
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
