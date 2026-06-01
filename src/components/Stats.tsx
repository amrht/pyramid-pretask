"use client";

import { STATS } from "@/lib/data";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section
      id="why"
      aria-labelledby="stats-heading"
      className="relative py-24 md:py-32"
    >
      <div className="container-edge">
        <Reveal className="mb-14 max-w-3xl md:mb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
            Pyramid Talent by the numbers
          </p>
          <h2
            id="stats-heading"
            className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05]"
          >
            A delivery engine, measured in{" "}
            <span className="text-display accent-gradient-text">outcomes</span>.
          </h2>
        </Reveal>

        <ul
          role="list"
          className="grid grid-cols-1 divide-y divide-white/[0.06] border-y border-white/[0.06] sm:grid-cols-2 sm:divide-y-0 sm:border-y lg:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <li
              key={stat.label}
              className="group relative flex flex-col gap-3 px-4 py-10 sm:px-8 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-white/[0.06]"
            >
              <Reveal delay={i * 0.08} className="contents">
                <div className="text-[clamp(2.75rem,5vw,4.25rem)] font-semibold leading-none tracking-tight">
                  <CountUp to={stat.value} />
                  <span className="accent-gradient-text">{stat.suffix}</span>
                </div>
                <div className="text-base font-medium text-fg">{stat.label}</div>
                <p className="text-sm text-fg-muted">{stat.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
