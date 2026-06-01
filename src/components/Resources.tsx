"use client";

import { ArrowUpRight } from "lucide-react";
import { RESOURCES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Resources() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative py-24 md:py-32"
    >
      <div className="container-edge">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
              Insights & resources
            </p>
            <h2
              id="insights-heading"
              className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05]"
            >
              More on{" "}
              <span className="text-display accent-gradient-text">
                Pyramid Talent
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium hover:border-accent/40 hover:text-accent"
            >
              View all insights
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <ul
          role="list"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {RESOURCES.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06} as="li" className="contents">
              <a
                href="#"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04]"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-bg/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    <span
                      aria-hidden
                      className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {r.type}
                  </span>
                  <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-sm text-fg-muted">{r.excerpt}</p>
                </div>
                <div className="mt-8 flex items-center justify-between text-xs text-fg-subtle">
                  <span>{r.readTime}</span>
                  <ArrowUpRight className="h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
