"use client";

import { useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

const faqs = [
  {
    q: "How do I know you will not overcharge me?",
    a: "You see the full diagnosis report and the price before any fix. We never charge for work you have not approved. The diagnosis itself is ¥20 with no commitment required.",
  },
  {
    q: "What if you cannot fix my laptop?",
    a: "If we cannot resolve your issue, there is no charge for the diagnosis. You only pay for successful fixes.",
  },
  {
    q: "How long does a diagnosis take?",
    a: "Most diagnoses are completed in 20–30 minutes. We send you a clear report with findings and fix options during the same session.",
  },
  {
    q: "Do I need to bring my laptop somewhere?",
    a: "We work with students in Qingdao. We can meet you at your location or a nearby spot. Contact us and we will arrange the best option.",
  },
  {
    q: "Can you fix any laptop brand?",
    a: "Yes. We work with all major brands: MacBook, Dell, HP, Lenovo, ASUS, Acer, Huawei, and more.",
  },
  {
    q: "Is there a warranty on the work?",
    a: "Deep system recovery includes a 30-day stability guarantee. If the same issue returns within 30 days, we fix it at no extra cost.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            Questions
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            Before you reach out.
          </h2>
        </ScrollAnimation>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <ScrollAnimation key={i} delay={i * 0.06}>
              <div className="rounded-xl border border-border bg-card transition-colors hover:border-gold-500/20">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left text-sm font-medium text-foreground"
                >
                  {faq.q}
                  <span
                    className={`ml-4 shrink-0 text-muted transition-transform ${
                      openIndex === i ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {openIndex === i && (
                  <div className="border-t border-border px-6 pb-5 pt-4">
                    <p className="text-sm leading-relaxed text-muted">{faq.a}</p>
                  </div>
                )}
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-sm text-muted">
              Have a different question? Ask us directly.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white"
            >
              Ask Now
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
