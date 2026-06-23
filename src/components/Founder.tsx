"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function Founder() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            Who we are
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            A student who saw the problem.
          </h2>
        </ScrollAnimation>

        <div className="mt-12 space-y-5 text-base leading-relaxed text-muted">
          <ScrollAnimation delay={0.1}>
            <p>
              I am an international student in Qingdao. When my laptop broke during exam season,
              I went to local repair shops. The quotes were confusing. The wait times were long.
              The explanations were in Chinese I could barely understand.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.15}>
            <p>
              I fixed it myself, learned how the system works, and started helping other students.
              That is how REVŌ began.
            </p>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <p>
              We are not a repair shop. We are a diagnostic service. We find the exact problem,
              explain it clearly, and fix it only if you approve. No upsells. No pressure.
            </p>
          </ScrollAnimation>
        </div>

        <ScrollAnimation delay={0.3}>
          <div className="mt-10 flex flex-wrap gap-4 text-sm text-muted">
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Built by a student for students
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Based in Qingdao
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              Transparent since day one
            </div>
          </div>
        </ScrollAnimation>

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
