"use client";

import ScrollAnimation from "./ScrollAnimation";

const rows = [
  { service: "System Diagnosis", price: "¥20", note: "One-time scan" },
  { service: "Software Fix", price: "¥50–¥80", note: "OS, drivers, malware" },
  { service: "VPN Setup", price: "¥60", note: "Stable configuration" },
  { service: "Cooling Fix", price: "¥80–¥120", note: "Thermal paste, cleaning" },
  { service: "Deep System Recovery", price: "¥120–¥180", note: "Full restore + 30-day guarantee" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            Transparent pricing
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            You see the price before you pay.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every fix has a clear price range. No hidden fees. No surprises.
            You approve every charge before we do any work.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="mt-12 overflow-hidden rounded-xl border border-border">
            {rows.map((row, i) => (
              <div
                key={row.service}
                className={`flex items-center justify-between px-6 py-4 sm:px-8 ${
                  i < rows.length - 1 ? "border-b border-border" : ""
                } ${i % 2 === 0 ? "bg-card" : "bg-surface/50"}`}
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{row.service}</p>
                  <p className="text-xs text-muted">{row.note}</p>
                </div>
                <p className="text-lg font-light text-gold-400">{row.price}</p>
              </div>
            ))}
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.3}>
          <div className="mt-8 text-center">
            <p className="text-xs text-muted">
              Diagnosis (¥20) is always the first step. You see the issue before any additional charges.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white"
            >
              Check Your Laptop
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
