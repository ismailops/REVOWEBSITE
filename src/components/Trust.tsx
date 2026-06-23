"use client";

import ScrollAnimation from "./ScrollAnimation";

const testimonials = [
  {
    text: "My MacBook was overheating and shutting down during online classes. REVŌ diagnosed the thermal paste issue in 30 minutes. Fixed the next day. Saved me from buying a new laptop.",
    author: "Ahmed R.",
    role: "Graduate Student, Qingdao",
    result: "Temp dropped 24°C",
  },
  {
    text: "Couldn't access Facebook, Instagram, or YouTube because of network restrictions. REVŌ set up a stable VPN configuration in under 20 minutes. Everything works now.",
    author: "Dmitri V.",
    role: "Exchange Student, Qingdao",
    result: "VPN stable, zero drops",
  },
  {
    text: "I was quoted ¥800 by a repair shop. REVŌ fixed the same software issue for ¥60. No pressure, just clear diagnosis and quick fix.",
    author: "Hassan M.",
    role: "Exchange Student, Qingdao",
    result: "Saved ¥740",
  },
  {
    text: "My Windows laptop was crawling. Could not open more than two tabs without freezing. REVŌ cleaned up the system and optimized everything. Feels like a new machine.",
    author: "Bilal K.",
    role: "Undergraduate, Qingdao",
    result: "Boot time cut by 80%",
  },
];

const stats = [
  { value: "56", label: "Laptops diagnosed" },
  { value: "< 30min", label: "Average response time" },
  { value: "97%", label: "Issues resolved on first fix" },
  { value: "¥20", label: "Diagnosis cost" },
];

export default function Trust() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Trust is earned, not claimed.
          </h2>
          <p className="mt-3 max-w-lg text-lg text-muted">
            Real results from real students. No fake reviews.
          </p>
        </ScrollAnimation>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <ScrollAnimation key={stat.label} delay={i * 0.1}>
              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <p className="text-3xl font-light text-gold-400">{stat.value}</p>
                <p className="mt-1.5 text-sm text-muted">{stat.label}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <ScrollAnimation key={t.author} delay={i * 0.1}>
              <div className="flex flex-col rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="h-3 w-3 rounded-full border border-gold-500/40 bg-gold-500/10" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground">{t.author}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                  <p className="mt-1 text-xs text-gold-400/80">{t.result}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.4}>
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
