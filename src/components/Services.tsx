"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Services() {
  const [active, setActive] = useState(SERVICES[0].id);
  const reduce = useReducedMotion();
  const current = SERVICES.find((s) => s.id === active) ?? SERVICES[0];

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next =
      e.key === "ArrowLeft"
        ? (idx - 1 + SERVICES.length) % SERVICES.length
        : (idx + 1) % SERVICES.length;
    setActive(SERVICES[next].id);
    const el = document.getElementById(`service-tab-${SERVICES[next].id}`);
    el?.focus();
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/[0.06] bg-gradient-to-b from-bg via-bg-elevated/40 to-bg py-24 md:py-32"
    >
      <div className="container-edge">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
              Our services
            </p>
            <h2
              id="services-heading"
              className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05]"
            >
              Four ways to shape your{" "}
              <span className="text-display accent-gradient-text">workforce</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-base text-fg-muted md:text-right">
              Choose the engagement model that fits the moment — and switch as
              your roadmap evolves.
            </p>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Service offerings"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service, i) => {
            const isActive = service.id === active;
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={i * 0.06} className="contents">
                <button
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  id={`service-tab-${service.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(service.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500",
                    isActive
                      ? "border-accent/30 bg-gradient-to-b from-accent/[0.07] to-transparent"
                      : "border-white/[0.06] bg-white/[0.015] hover:border-white/15 hover:bg-white/[0.03]"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                        isActive
                          ? "border-accent/30 bg-accent/10 text-accent"
                          : "border-white/[0.08] bg-white/[0.02] text-fg-muted"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "text-xs tracking-widest uppercase transition-colors",
                        isActive ? "text-accent" : "text-fg-subtle"
                      )}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-tight">
                    {service.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm transition-colors",
                      isActive ? "text-accent" : "text-fg-subtle"
                    )}
                  >
                    {service.tagline}
                  </p>
                  <div
                    aria-hidden
                    className={cn(
                      "absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent transition-opacity",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </button>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              id={`service-panel-${current.id}`}
              aria-labelledby={`service-tab-${current.id}`}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 md:grid-cols-5 md:p-10"
            >
              <div className="md:col-span-3">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-base text-fg-muted md:text-lg">
                  {current.description}
                </p>
                <a
                  href="#contact"
                  className="group mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.02] px-4 py-2 text-sm font-medium hover:border-accent/40 hover:text-accent"
                >
                  Talk to a specialist
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <ul className="grid content-start gap-3 md:col-span-2">
                {current.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-fg-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
