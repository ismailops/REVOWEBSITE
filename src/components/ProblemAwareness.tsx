"use client";

import ScrollAnimation from "./ScrollAnimation";

const problems = [
  {
    title: "Slow before exams",
    description: "Your laptop lags when you need it most. Deadlines do not wait.",
  },
  {
    title: "Overheating",
    description: "Fan noise, heat, unexpected shutdowns during study sessions.",
  },
  {
    title: "System crashes",
    description: "Blue screens, freezes, apps closing without warning.",
  },
  {
    title: "VPN & software issues",
    description: "Connectivity problems, driver conflicts, incompatible updates.",
  },
  {
    title: "Startup failure",
    description: "Your laptop refuses to turn on. Files are inaccessible.",
  },
  {
    title: "Battery draining fast",
    description: "Charged to 100% but dead in under an hour.",
  },
];

export default function ProblemAwareness() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            The anxiety before exams is bad enough.
          </h2>
          <p className="mt-3 max-w-lg text-lg text-muted">
            Your laptop should not be another problem on the list.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <ScrollAnimation key={problem.title} delay={i * 0.08}>
              <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-gold-500/30 hover:bg-surface">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border border-border text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-base font-medium text-foreground">
                  {problem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {problem.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.3}>
          <div className="mt-16 text-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white"
            >
              Send Your Issue
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
