"use client";

import ScrollAnimation from "./ScrollAnimation";

const steps = [
  {
    step: "1",
    title: "Send your issue",
    description:
      "Message us on WhatsApp or WeChat with a brief description of what your laptop is doing. Takes 30 seconds.",
  },
  {
    step: "2",
    title: "We diagnose",
    description:
      "We run a complete system check and identify the exact cause. You receive a clear report within the same session.",
  },
  {
    step: "3",
    title: "You approve. We fix.",
    description:
      "You see the issue and the price. You decide. No pressure. No upsell. We only fix what you approve.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            The process
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            Three steps to a working laptop.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            No technical knowledge required. You stay in control the entire time.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <ScrollAnimation key={s.step} delay={i * 0.15}>
              <div className="relative rounded-xl border border-border bg-card p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 text-sm text-gold-400">
                  {s.step}
                </span>
                <h3 className="mt-6 text-lg font-medium text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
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
