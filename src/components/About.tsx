"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Built by a student. For students.
          </h2>
        </ScrollAnimation>

        <div className="mt-12 space-y-5 text-base leading-relaxed text-muted">
          <ScrollAnimation delay={0.1}>
            <p>
              REVŌ started because we saw the same problem again and again:
              international students overpaying for laptop repairs or getting ignored by local shops.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <p>
              We are students ourselves. We know what it is like when your laptop fails
              the night before an exam. You need fast, clear help, not technical jargon,
              not hidden fees, not a week of waiting.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.3}>
            <p>
              We diagnose every system thoroughly, explain the issue in plain language,
              and only fix what you approve. No upsells. No pressure. Just clarity.
            </p>
          </ScrollAnimation>
        </div>

        <ScrollAnimation delay={0.4}>
          <div className="mt-10 flex flex-wrap gap-4 text-sm text-muted">
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Founded by international students
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Operating in Qingdao
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Transparent service
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.5}>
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
