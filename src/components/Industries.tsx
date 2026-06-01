"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { INDUSTRIES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Industries() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = INDUSTRIES.length;

  const { ref: visibilityRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const totalScroll = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -totalScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top top",
          end: () => `+=${totalScroll()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              total - 1,
              Math.round(self.progress * (total - 1))
            );
            setActiveIndex(idx);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduce, total]);

  const goTo = (idx: number) => {
    const trigger = ScrollTrigger.getAll().find(
      (t) => t.trigger === sectionRef.current
    );
    if (!trigger) {
      const el = document.getElementById(`industry-card-${idx}`);
      el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      return;
    }
    const ratio = idx / (total - 1);
    const target = trigger.start + (trigger.end - trigger.start) * ratio;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      ref={(el) => {
        sectionRef.current = el;
        visibilityRef(el);
      }}
      aria-labelledby="industries-heading"
      className="relative md:h-[100svh]"
    >
      <div
        ref={stageRef}
        className="relative flex h-full flex-col py-20 md:py-0"
      >
        <div className="container-edge md:pt-24">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-12">
            <Reveal className="max-w-2xl">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-accent">
                Industries we serve · {total} practices
              </p>
              <h2
                id="industries-heading"
                className="text-[clamp(1.75rem,4.5vw,3.25rem)] font-semibold leading-[1.05]"
              >
                Deep expertise across the{" "}
                <span className="text-display accent-gradient-text">
                  regulated edge
                </span>
                .
              </h2>
            </Reveal>
          </div>
        </div>

        <div
          className="relative mt-8 flex-1 md:mt-0 md:flex md:items-center md:overflow-hidden"
          aria-roledescription="carousel"
        >
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-5 will-change-transform sm:px-8 md:gap-8 md:px-[10vw] lg:gap-10"
          >
            {INDUSTRIES.map((industry, i) => {
              const Icon = industry.icon;
              const isActive = inView && i === activeIndex;
              return (
                <article
                  key={industry.id}
                  id={`industry-card-${i}`}
                  aria-label={industry.name}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative flex w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-6 transition-colors duration-500 sm:w-[60vw] md:w-[44vw] md:p-8 lg:w-[34vw] lg:p-10 xl:w-[30vw] ${
                    isActive
                      ? "border-accent/30 from-white/[0.06] via-white/[0.02] to-transparent"
                      : "border-white/[0.06] from-white/[0.02] via-white/[0.01] to-transparent"
                  }`}
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl transition-opacity duration-700 ${
                      isActive ? "bg-accent/[0.18] opacity-100" : "bg-accent/0 opacity-0"
                    }`}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors ${
                          isActive
                            ? "border-accent/30 bg-accent/10 text-accent"
                            : "border-white/[0.08] bg-white/[0.02] text-fg-muted"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-fg-subtle">
                        {String(i + 1).padStart(2, "0")} ·{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold tracking-tight md:text-3xl">
                      {industry.name}
                    </h3>
                    <p className="mt-4 text-sm text-fg-muted md:text-base">
                      {industry.description}
                    </p>
                  </div>
                  <div className="relative mt-8">
                    <ul role="list" className="grid gap-2">
                      {industry.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-sm text-fg"
                        >
                          <span
                            aria-hidden
                            className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="group/cta mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg underline-offset-8 hover:text-accent hover:underline"
                    >
                      Talk to the {industry.shortName.toLowerCase()} practice
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              );
            })}
            <div aria-hidden className="w-[5vw] shrink-0 md:w-[20vw]" />
          </div>
        </div>

        <div className="container-edge mt-8 md:mt-0 md:pb-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous industry"
                onClick={() => goTo(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-fg-muted transition-colors hover:border-accent/40 hover:text-fg disabled:opacity-40 md:inline-flex"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next industry"
                onClick={() => goTo(Math.min(total - 1, activeIndex + 1))}
                disabled={activeIndex === total - 1}
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-fg-muted transition-colors hover:border-accent/40 hover:text-fg disabled:opacity-40 md:inline-flex"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <div
                className="ml-1 flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Jump to industry"
              >
                {INDUSTRIES.map((ind, i) => (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`Go to ${ind.name}`}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-6 bg-accent"
                        : "w-3 bg-white/15 hover:bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-fg-subtle">
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <div
                aria-hidden
                className="relative h-px w-32 overflow-hidden rounded-full bg-white/[0.08] md:w-48"
              >
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent/40 via-accent to-accent-warm"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
