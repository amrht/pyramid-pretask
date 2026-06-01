"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false }
);

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);

  const ease = [0.22, 1, 0.36, 1] as const;
  const word: Variants = {
    hidden: { y: "120%", opacity: 0 },
    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: { duration: 0.9, ease, delay: 0.2 + i * 0.05 },
    }),
  };

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-12 pt-28 md:justify-end md:pb-24 md:pt-40"
      aria-label="Hero"
    >
      <motion.div
        aria-hidden
        style={{ y, scale }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-bg opacity-60 mask-fade-b" />
        <div className="absolute -top-32 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(232,184,107,0.18),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-20%] left-[10%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(110,193,201,0.10),transparent_60%)] blur-3xl" />

        <div className="absolute inset-0">
          <HeroCanvas />
        </div>
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] select-none overflow-hidden [mask-image:linear-gradient(to_top,black_60%,transparent_100%)]"
      >
        <div className="grain mega-wordmark text-center text-[clamp(3.5rem,10vw,8rem)] text-white/[0.06]">
          pyramid
        </div>
      </div>

      <motion.div style={{ opacity }} className="container-edge w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-fg-muted backdrop-blur-md md:mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>Skills-first delivery · 400+ enterprise clients · 50+ markets</span>
        </motion.div>

        <h1 className="max-w-[18ch] text-[clamp(2.25rem,7vw,6.5rem)] font-semibold leading-[0.98] tracking-tight">
          {["Talent", "engineered"].map((w, i) => (
            <span key={w} className="block reveal-mask">
              <motion.span
                custom={i}
                variants={word}
                initial="hidden"
                animate="show"
                className="inline-block"
              >
                {w}
              </motion.span>
            </span>
          ))}
          <span className="block reveal-mask">
            <motion.span
              variants={word}
              custom={2}
              initial="hidden"
              animate="show"
              className="inline-block"
            >
              for the{" "}
              <span className="text-display accent-gradient-text">enterprise</span>{" "}
              edge.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="mt-6 max-w-xl text-base text-fg-muted md:mt-8 md:text-lg"
        >
          We connect industry leaders with the world&apos;s best talent — and we
          make sure each is the right fit for the other. Custom workforce
          solutions across IT, engineering and professional disciplines,
          delivered through a powerful global engine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease }}
          className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:mt-10"
        >
          <Link
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-black transition-all hover:bg-accent-warm hover:shadow-[0_0_40px_-8px_rgba(232,184,107,0.55)]"
          >
            Hire talent
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#pathways"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-5 py-3 text-sm font-medium text-fg backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            Explore careers
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
