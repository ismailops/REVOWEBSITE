"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function CTA() {
  return (
    <section id="contact" className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <ScrollAnimation>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Describe your issue.
            <br />
            <span className="font-medium text-gold-400">We will tell you what is wrong.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-muted">
            No cost. No obligation. Just a clear diagnosis so you know exactly what your laptop needs.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="mx-auto mt-12 max-w-md">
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
                placeholder="Describe your issue briefly..."
                className="w-full rounded-xl border border-border bg-surface px-5 py-3.5 text-sm text-foreground placeholder:text-muted/50 focus:border-gold-500/40 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-gold-500 px-8 text-sm font-medium text-black transition-all hover:bg-gold-400"
              >
                Send via WhatsApp
              </button>
            </form>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted">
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
              We respond within 30 minutes during active hours.
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
