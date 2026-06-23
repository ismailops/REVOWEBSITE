"use client";

import ScrollAnimation from "./ScrollAnimation";

const pains = [
  {
    title: "Laptop slows down right before exams",
    text: "You have deadlines. Your laptop has other plans. Files take forever to open. The system freezes at the worst moment.",
  },
  {
    title: "Overheating during study sessions",
    text: "The fan is loud. The bottom is hot. The laptop shuts down unexpectedly in the middle of work.",
  },
  {
    title: "System crashes with no warning",
    text: "Blue screens, frozen screens, apps closing for no reason. You lose progress and patience.",
  },
  {
    title: "Can't access the websites you need",
    text: "University portals, research databases, international services. Nothing works, and you don't know why.",
  },
  {
    title: "Laptop won't start",
    text: "You press the power button. Nothing happens. All your files, all your work — inaccessible.",
  },
  {
    title: "Battery dies in under an hour",
    text: "Fully charged at 100%, dead at 20% in 45 minutes. You cannot work without being plugged in.",
  },
];

export default function ProblemAwareness() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            The real problem
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            You need your laptop to work.
            <br />
            <span className="font-medium text-foreground">Not a technical explanation.</span>
          </h2>
        </ScrollAnimation>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((pain, i) => (
            <ScrollAnimation key={pain.title} delay={i * 0.06}>
              <div className="h-full bg-card p-6 sm:p-8">
                <span className="text-4xl font-light text-gold-500/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-medium text-foreground">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pain.text}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-sm text-muted">
              You do not need to know what is wrong. You need someone who does.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white"
            >
              Send Your Issue
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
