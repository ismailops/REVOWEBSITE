"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden">
      <ThreeScene />

      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your laptop should not
            <br />
            <span className="font-medium text-gold-400">slow down your life.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          We diagnose the exact issue before any repair.
          <br />
          No guesswork. No unnecessary cost.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gold-500 px-8 text-sm font-medium text-black transition-all hover:bg-gold-400 sm:w-auto"
          >
            Get Diagnosis
          </a>
          <a
            href="#pricing"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/10 px-8 text-sm text-white/80 transition-all hover:border-white/30 hover:text-white sm:w-auto"
          >
            View Pricing
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted"
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold-500" />
            Student friendly
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold-500" />
            Transparent pricing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold-500" />
            No repair without approval
          </span>
        </motion.div>
      </div>
    </section>
  );
}
