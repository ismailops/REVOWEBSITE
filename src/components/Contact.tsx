"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <ScrollAnimation>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            Get help now
          </span>
          <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">
            Describe your issue.
            <br />
            <span className="font-medium text-gold-400">We will tell you what is wrong.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
            Send us a message with a brief description. We respond within 30 minutes during active hours.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="mx-auto mt-12 max-w-sm">
            <form
              action="https://wa.me/8617762036814"
              method="GET"
              target="_blank"
              className="flex flex-col gap-4"
            >
              <div className="hidden">
                <input type="text" name="_hp" autoComplete="off" tabIndex={-1} />
              </div>
              <input
                type="text"
                name="text"
                placeholder="Briefly describe your issue..."
                className="w-full rounded-xl border border-border bg-surface px-5 py-3.5 text-sm text-foreground placeholder:text-muted/40 focus:border-gold-500/40 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-gold-500 px-8 text-sm font-medium text-black transition-all hover:bg-gold-400"
              >
                Send via WhatsApp
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted">
              <a
                href="https://instagram.com/ismail.chekrounii"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Instagram: @ismail.chekrounii
              </a>
              <span className="text-muted/40">/</span>
              <span>WeChat: IsmailChekrouni</span>
            </div>

            <p className="mt-2 text-xs text-muted">
              Diagnosis costs ¥20. No commitment required.
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
