"use client";

import ReactCountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "motion/react";

type CountUpProps = {
  to: number;
  duration?: number;
  className?: string;
};

export function CountUp({ to, duration = 2.2, className }: CountUpProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "-15% 0px",
  });

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <ReactCountUp
          end={to}
          duration={reduce ? 0 : duration}
          separator=","
          easingFn={(t, b, c, d) => {
            const x = t / d;
            return c * (1 - Math.pow(1 - x, 4)) + b;
          }}
        />
      ) : (
        0
      )}
    </span>
  );
}
