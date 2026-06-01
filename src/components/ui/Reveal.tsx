"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "h1" | "h2" | "h3" | "p";
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  y = 24,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y, filter: reduce ? "none" : "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
        delay,
      },
    },
  };

  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px -10% 0px", amount: 0.2 }}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
