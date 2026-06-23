"use client";

import ScrollAnimation from "./ScrollAnimation";

const steps = [
  {
    step: "01",
    title: "Diagnose",
    description:
      "We run 80+ diagnostic checks on your system to identify the root cause of every issue.",
  },
  {
    step: "02",
    title: "Identify",
    description:
      "You receive a clear report with the exact issue and all available fix options.",
  },
  {
    step: "03",
    title: "Fix",
    description:
      "You approve the repair. We fix it. No surprises. No unnecessary charges.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Three steps to clarity.
          </h2>
          <p className="mt-3 max-w-lg text-lg text-muted">
            No technical knowledge required. You stay in control.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <ScrollAnimation key={step.step} delay={i * 0.15}>
              <div className="relative rounded-xl border border-border bg-card p-8">
                <span className="text-5xl font-light text-gold-500/20">
                  {step.step}
                </span>
                <h3 className="mt-4 text-xl font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.4}>
          <div className="mt-16 text-center">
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
