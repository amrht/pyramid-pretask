"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-20%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -8, reduce ? 0 : 8]);

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden py-28 md:py-40"
    >
      <motion.div
        aria-hidden
        style={{ y, rotate }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(232,184,107,0.18),transparent_55%)]" />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 grid-bg opacity-30 mask-fade-b"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] select-none [mask-image:linear-gradient(to_top,black_55%,transparent_100%)]"
      >
        <div className="grain mega-wordmark whitespace-nowrap text-center text-[clamp(5rem,16vw,14rem)] text-white/[0.04]">
          pyramid&nbsp;talent
        </div>
      </div>

      <div className="container-edge relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-fg-muted backdrop-blur-md"
        >
          <span className="inline-block h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
          Now partnering with leaders shaping 2026
        </motion.p>

        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[18ch] text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-[1] tracking-tight"
        >
          We can transform the future,{" "}
          <span className="text-display accent-gradient-text">together.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-base text-fg-muted md:text-lg"
        >
          Let&apos;s collaborate to nurture people-centric solutions that match
          your needs, culture and goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="mailto:info@pyramidconsultinginc.com"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-black transition-all hover:bg-accent-warm hover:shadow-[0_0_40px_-8px_rgba(232,184,107,0.55)]"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="tel:+911203592600"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-medium text-fg backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            +91 120 3592 600
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
