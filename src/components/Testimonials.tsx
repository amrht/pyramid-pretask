"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: false, skipSnaps: false },
    reduce ? [] : [Autoplay({ delay: 6000, stopOnInteraction: true })]
  );
  const [selected, setSelected] = useState(0);
  const snapCount = TESTIMONIALS.length;

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-bg-elevated/40 py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-72 max-w-5xl bg-[radial-gradient(circle_at_top,rgba(232,184,107,0.10),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[1] select-none [mask-image:linear-gradient(to_top,black_55%,transparent_100%)]"
      >
        <div className="grain mega-wordmark whitespace-nowrap text-center text-[clamp(5rem,16vw,14rem)] text-white/[0.04]">
          pyramid&nbsp;talent
        </div>
      </div>
      <div className="container-edge relative">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
              Voices from clients & consultants
            </p>
            <h2
              id="testimonials-heading"
              className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05]"
            >
              Trusted on both{" "}
              <span className="text-display accent-gradient-text">
                sides of the table
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex items-center gap-2">
            <button
              aria-label="Previous testimonial"
              onClick={scrollPrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={scrollNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <div
          ref={emblaRef}
          className="overflow-hidden"
          aria-roledescription="carousel"
          aria-label="Client and consultant testimonials"
        >
          <div className="flex">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${TESTIMONIALS.length}`}
                className="grid min-w-0 flex-[0_0_100%] gap-8 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-6 md:grid-cols-12 md:gap-12 md:p-12 lg:flex-[0_0_calc(100%-2rem)] lg:mr-8"
              >
                <div className="flex flex-col gap-4 md:col-span-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <Quote className="h-5 w-5" />
                  </span>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-fg-muted">
                    <span
                      className={cn(
                        "inline-block h-1.5 w-1.5 rounded-full",
                        t.type === "Client" ? "bg-accent" : "bg-accent-cool"
                      )}
                      aria-hidden
                    />
                    {t.type}
                  </span>
                </div>
                <blockquote className="md:col-span-9">
                  <p className="text-display text-2xl font-normal italic leading-snug text-fg md:text-[2rem]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <figcaption className="mt-8 flex flex-col border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-base font-semibold">{t.name}</div>
                      <div className="text-sm text-fg-muted">
                        {t.role} · {t.org}
                      </div>
                    </div>
                    <div className="mt-4 text-xs uppercase tracking-[0.2em] text-fg-subtle sm:mt-0">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(TESTIMONIALS.length).padStart(2, "0")}
                    </div>
                  </figcaption>
                </blockquote>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-1.5" role="tablist" aria-label="Jump to testimonial">
          {Array.from({ length: snapCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === selected
                  ? "w-8 bg-accent"
                  : "w-3 bg-white/15 hover:bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
