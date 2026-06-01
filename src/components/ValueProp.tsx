"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Compass, GitBranch, Layers, Target } from "lucide-react";

const PILLARS = [
  {
    icon: Compass,
    title: "Skills-first by design",
    body: "We move past credentials and titles. Every match is grounded in proven capability — measured, validated and ready for what's next.",
  },
  {
    icon: Target,
    title: "Custom, not catalog",
    body: "No off-the-shelf engagements. Each program is shaped around your stack, culture, KPIs and timeline — and adapts as priorities shift.",
  },
  {
    icon: GitBranch,
    title: "Onshore. Nearshore. Offshore.",
    body: "A hybrid global delivery model that blends speed, cost and proximity — with consultant care that protects retention end-to-end.",
  },
  {
    icon: Layers,
    title: "Beyond the placement",
    body: "Engagement, enablement and continuous review keep teams shipping — and turn placements into multi-year strategic partnerships.",
  },
];

export function ValueProp() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 25%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const lineProgress = useTransform(smooth, [0, 0.95], [0, 1]);
  const glowY = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const glowOpacity = useTransform(
    smooth,
    [0, 0.05, 0.9, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      aria-labelledby="value-heading"
      className="relative py-24 md:py-32"
    >
      <div className="container-edge grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">
                Why Pyramid
              </p>
              <h2
                id="value-heading"
                className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05]"
              >
                More than{" "}
                <span className="text-display accent-gradient-text">
                  access to talent.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base text-fg-muted md:text-lg">
                You get a dedicated partner committed to deeply understanding
                your requirements — and offering market-driven, customized
                talent solutions that work for you. Fast access to tested IT,
                engineering and professional talent through a powerful global
                engine and a skills-first approach.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="#services"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg underline-offset-8 hover:text-accent hover:underline"
              >
                See how we partner
                <span aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>

        <ol
          className="relative lg:col-span-7"
          aria-label="What you get when you partner with Pyramid Talent"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-white/[0.08] md:left-[23px]"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: lineProgress }}
            className="pointer-events-none absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-accent via-accent/70 to-accent-warm md:left-[23px]"
          />
          <motion.div
            aria-hidden
            style={{ top: glowY, opacity: reduce ? 0 : glowOpacity }}
            className="pointer-events-none absolute left-[16px] z-10 -mt-3 h-6 w-[7px] -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_4px_rgba(232,184,107,0.65)] md:left-[20px]"
          />
          <motion.div
            aria-hidden
            style={{ top: glowY, opacity: reduce ? 0 : glowOpacity }}
            className="pointer-events-none absolute left-[19px] -ml-8 -mt-px h-px w-12 origin-left bg-gradient-to-r from-accent to-transparent md:left-[23px]"
          />

          {PILLARS.map((p, i) => {
            const start = i / PILLARS.length;
            const end = (i + 0.65) / PILLARS.length;
            return (
              <PillarRow
                key={p.title}
                index={i}
                Icon={p.icon}
                title={p.title}
                body={p.body}
                progress={smooth}
                activeRange={[start, end]}
                reduce={!!reduce}
              />
            );
          })}
        </ol>
      </div>
    </section>
  );
}

type RowProps = {
  index: number;
  Icon: typeof Compass;
  title: string;
  body: string;
  progress: ReturnType<typeof useSpring>;
  activeRange: [number, number];
  reduce: boolean;
};

function PillarRow({
  index,
  Icon,
  title,
  body,
  progress,
  activeRange,
  reduce,
}: RowProps) {
  const [start, end] = activeRange;
  const iconScale = useTransform(
    progress,
    [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
    reduce ? [1, 1, 1, 1] : [0.85, 1.12, 1.12, 1]
  );
  const iconGlow = useTransform(
    progress,
    [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
    reduce ? [0, 0, 0, 0] : [0, 0.9, 0.9, 0.3]
  );
  const ringOpacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
    reduce ? [0.3, 0.3, 0.3, 0.3] : [0.1, 1, 1, 0.55]
  );
  const titleColor = useTransform(
    progress,
    [start, end],
    reduce ? ["#f4f4f5", "#f4f4f5"] : ["#a1a1aa", "#f4f4f5"]
  );

  return (
    <li className="relative pb-12 pl-14 last:pb-0 md:pl-16">
      <Reveal delay={index * 0.05} className="contents">
        <motion.span
          aria-hidden
          style={{ scale: iconScale, opacity: ringOpacity }}
          className="absolute left-0 top-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-bg-elevated md:h-12 md:w-12"
        >
          <motion.span
            aria-hidden
            style={{ opacity: iconGlow }}
            className="absolute inset-0 rounded-full bg-accent/20 blur-md"
          />
          <Icon className="relative h-4 w-4 text-accent md:h-5 md:w-5" />
        </motion.span>
        <motion.h3
          style={{ color: titleColor }}
          className="text-xl font-semibold tracking-tight md:text-2xl"
        >
          {title}
        </motion.h3>
        <p className="mt-2 text-fg-muted md:text-lg">{body}</p>
      </Reveal>
    </li>
  );
}
