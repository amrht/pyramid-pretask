"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import {
  Brain,
  Cpu,
  Database,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const LAYERS = [
  {
    id: "platform",
    eyebrow: "01 · Engine",
    title: "One global talent engine",
    body: "A single, intelligence-driven platform that orchestrates sourcing, vetting, deployment and care — across every market, every timezone.",
    icon: Network,
    tone: "from-accent/20 via-accent/[0.04] to-transparent",
  },
  {
    id: "data",
    eyebrow: "02 · Signal",
    title: "Skills, validated by data",
    body: "Every profile is enriched with proven capability signals, calibrated against the real demands of regulated, mission-critical work.",
    icon: Database,
    tone: "from-accent-cool/20 via-accent-cool/[0.04] to-transparent",
  },
  {
    id: "ai",
    eyebrow: "03 · Intelligence",
    title: "AI that augments humans",
    body: "Generative match scoring, role-fit forecasting and consultant care nudges — embedded into the workflow, not bolted on after.",
    icon: Brain,
    tone: "from-accent/25 via-accent/[0.04] to-transparent",
  },
  {
    id: "delivery",
    eyebrow: "04 · Delivery",
    title: "Pods, programs, partnerships",
    body: "From single placements to multi-year managed programs — outcomes governed by SLAs, retention metrics and quarterly business reviews.",
    icon: Workflow,
    tone: "from-accent-cool/20 via-accent-cool/[0.04] to-transparent",
  },
  {
    id: "trust",
    eyebrow: "05 · Trust",
    title: "Compliance, built-in",
    body: "ISO-aligned controls, Joint Commission credentialing where it matters, and Employer of Record across 50+ countries — by default.",
    icon: ShieldCheck,
    tone: "from-accent/25 via-accent/[0.04] to-transparent",
  },
];

export function Platform() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;
    if (reduce) return;
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".platform-card");
      const total = cards.length;

      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: total - i,
          rotateX: i === 0 ? 0 : -28,
          y: i === 0 ? 0 : 140 + i * 14,
          scale: i === 0 ? 1 : 0.92 - i * 0.015,
          opacity: i === 0 ? 1 : 0,
          transformPerspective: 1400,
          transformOrigin: "50% 100%",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top top",
          end: () => `+=${window.innerHeight * (total - 0.4)}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.floor(self.progress * total + 0.05)
            );
            setActive(idx);
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        const prev = cards[i - 1];
        tl.to(
          prev,
          {
            y: -90,
            rotateX: 24,
            scale: 0.86,
            opacity: 0,
            filter: "blur(6px)",
            duration: 1,
            ease: "power2.inOut",
          },
          i
        ).to(
          card,
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power2.out",
          },
          i
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="platform"
      ref={sectionRef}
      aria-labelledby="platform-heading"
      className="relative isolate h-[100svh] overflow-hidden border-y border-white/[0.06] bg-bg"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 grid-bg opacity-[0.18]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[60vmin] -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(232,184,107,0.10),transparent_60%)]"
      />

      <div
        ref={stageRef}
        className="container-edge relative flex h-full flex-col justify-between py-20 md:py-24"
      >
        <header ref={eyebrowRef} className="max-w-3xl">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-accent">
            The Pyramid Platform
          </p>
          <h2
            id="platform-heading"
            className="text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.02]"
          >
            One platform.{" "}
            <span className="text-display accent-gradient-text">
              Every stage of talent.
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm text-fg-muted md:text-base">
            Scroll through the stack — engine, signal, intelligence, delivery,
            trust. Each layer composes the next.
          </p>
        </header>

        <div
          ref={cardsRef}
          className="perspective-1200 relative mx-auto flex w-full max-w-3xl flex-1 items-center justify-center"
        >
          <div className="preserve-3d relative h-[clamp(280px,42vh,420px)] w-full">
            {LAYERS.map((layer, i) => {
              const Icon = layer.icon;
              return (
                <article
                  key={layer.id}
                  className={`platform-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br ${layer.tone} p-7 backdrop-blur-md md:p-10`}
                  style={{ willChange: "transform, opacity, filter" }}
                  aria-hidden={i !== active}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-bg-elevated/40"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/[0.18] blur-3xl"
                  />
                  <div className="relative flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-fg-subtle">
                        {layer.eyebrow}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-[2rem]">
                        {layer.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent md:h-14 md:w-14">
                      <Icon className="h-5 w-5 md:h-6 md:w-6" />
                    </span>
                  </div>
                  <p className="relative mt-6 max-w-xl text-sm text-fg-muted md:text-base">
                    {layer.body}
                  </p>
                  <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5 text-xs text-fg-subtle">
                    <span className="tabular-nums">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(LAYERS.length).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 text-accent" />
                      <span className="uppercase tracking-[0.2em]">
                        Pyramid OS
                      </span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="mt-6 flex items-center justify-between gap-4">
          <div className="hidden text-xs uppercase tracking-[0.2em] text-fg-subtle md:block">
            {LAYERS[active]?.eyebrow}
          </div>
          <div className="flex w-full items-center gap-3 md:w-auto md:flex-1 md:justify-end">
            <div className="relative h-[2px] flex-1 max-w-md overflow-hidden rounded-full bg-white/[0.08]">
              <div
                ref={progressRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-accent/40 via-accent to-accent-warm"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="tabular-nums text-xs text-fg-subtle">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(LAYERS.length).padStart(2, "0")}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
