"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { PyramidWordmark } from "@/components/ui/PyramidMark";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.06] bg-bg/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="container-edge flex h-16 items-center justify-between md:h-20"
      >
        <Link
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Pyramid Talent home"
        >
          <PyramidWordmark className="h-6 w-auto text-fg transition-opacity duration-300 group-hover:opacity-80 md:h-7" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-fg-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="#pathways"
            className="rounded-full px-4 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            Find jobs
          </Link>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-all hover:bg-accent"
          >
            Hire talent
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-t border-white/[0.06] bg-bg/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="container-edge flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base text-fg-muted hover:bg-white/[0.04] hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
            <Link
              href="#pathways"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/10 px-4 py-2.5 text-center text-sm font-medium"
            >
              Find jobs
            </Link>
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-fg px-4 py-2.5 text-center text-sm font-medium text-bg"
            >
              Hire talent
            </Link>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
