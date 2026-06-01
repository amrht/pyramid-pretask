import { PARTNER_LOGOS } from "@/lib/data";

export function LogoMarquee() {
  const items = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      aria-label="Industry partnerships and certifications"
      className="relative border-y border-white/[0.06] bg-bg/50 py-10"
    >
      <div className="container-edge mb-6 flex items-center justify-between gap-6 text-xs uppercase tracking-[0.2em] text-fg-subtle">
        <span>Industry partnerships</span>
        <span className="hidden h-px flex-1 bg-white/[0.06] md:block" />
        <span>Certifications · Memberships</span>
      </div>
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 will-change-transform">
          {items.map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="flex shrink-0 items-center gap-2 text-base font-medium text-fg-muted/80"
              aria-hidden={i >= PARTNER_LOGOS.length}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent/50" />
              <span className="text-display">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
