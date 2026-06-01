"use client";

import { ArrowUpRight, Briefcase, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const PATHS = [
  {
    id: "talent",
    eyebrow: "Looking for the right talent?",
    title: "Build a workforce that delivers outcomes.",
    body: "Tell us about the roles, skills and timelines. Our specialists will design a delivery model and submit profiles within 48–72 hours.",
    cta: "Hire talent",
    icon: Target,
    href: "#contact",
    accent: "accent" as const,
  },
  {
    id: "career",
    eyebrow: "Looking for career opportunities?",
    title: "Find a role that fits your skills, goals and life.",
    body: "Join 10,000+ consultants placed each year at forward-thinking organizations — with leading consultant care and a fair, unbiased culture.",
    cta: "Explore careers",
    icon: Briefcase,
    href: "#",
    accent: "cool" as const,
  },
];

export function Pathways() {
  return (
    <section
      id="pathways"
      aria-labelledby="pathways-heading"
      className="relative border-y border-white/[0.06] bg-gradient-to-b from-bg via-bg-elevated/30 to-bg py-24 md:py-32"
    >
      <h2 id="pathways-heading" className="sr-only">
        Choose your path
      </h2>
      <div className="container-edge grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {PATHS.map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.id} delay={i * 0.08} as="div" className="contents">
              <a
                href={p.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.015] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04] md:p-10"
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100 ${
                    p.accent === "accent"
                      ? "bg-[radial-gradient(circle_at_30%_-20%,rgba(232,184,107,0.18),transparent_60%)]"
                      : "bg-[radial-gradient(circle_at_70%_-20%,rgba(110,193,201,0.16),transparent_60%)]"
                  }`}
                />
                <div className="relative">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      p.accent === "accent"
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : "border-accent-cool/30 bg-accent-cool/10 text-accent-cool"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-6 text-xs uppercase tracking-[0.2em] text-fg-muted">
                    {p.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight md:text-[2rem]">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base text-fg-muted">{p.body}</p>
                </div>
                <div className="relative mt-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                    {p.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span
                    aria-hidden
                    className="text-display text-5xl text-fg-subtle/30 md:text-7xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
