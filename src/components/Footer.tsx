import Link from "next/link";
import { PyramidWordmark } from "@/components/ui/PyramidMark";

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V10H5.67v8.34h2.67zM7 8.84a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.5v-4.57c0-2.45-1.31-3.59-3.06-3.59a2.64 2.64 0 0 0-2.4 1.32V10h-2.66v8.34h2.66v-4.65c0-1.23.23-2.42 1.76-2.42 1.5 0 1.52 1.4 1.52 2.5v4.57h2.18z" />
    </svg>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
    </svg>
  );
}

function YouTubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

const COL_SOLUTIONS = [
  { label: "Contract & C2H", href: "#services" },
  { label: "Direct hire", href: "#services" },
  { label: "Teams as a Service", href: "#services" },
  { label: "Employer of record", href: "#services" },
];

const COL_INDUSTRIES = [
  { label: "BFSI", href: "#industries" },
  { label: "Healthcare", href: "#industries" },
  { label: "Technology", href: "#industries" },
  { label: "Manufacturing", href: "#industries" },
];

const COL_COMPANY = [
  { label: "About", href: "#" },
  { label: "Insights", href: "#insights" },
  { label: "Careers", href: "#pathways" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative border-t border-white/[0.06] bg-bg-elevated/30"
    >
      <div className="container-edge py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="#top"
              className="inline-flex items-center"
              aria-label="Pyramid Talent"
            >
              <PyramidWordmark className="h-8 w-auto text-fg" />
            </Link>
            <p className="mt-6 max-w-md text-sm text-fg-muted">
              Pyramid IT Consulting Private Limited — premium global talent
              solutions for enterprise leaders across staffing, technology and
              workforce transformation.
            </p>
            <address className="not-italic mt-6 text-sm text-fg-muted">
              <div>D-25 & D-26, Sector 63, Noida-201301</div>
              <div className="mt-1">
                <a
                  href="mailto:info@pyramidconsultinginc.com"
                  className="hover:text-fg"
                >
                  info@pyramidconsultinginc.com
                </a>
              </div>
              <div>
                <a href="tel:+911203592600" className="hover:text-fg">
                  +91 120 3592 600
                </a>
              </div>
            </address>
            <div className="mt-6 flex gap-2">
              <a
                aria-label="LinkedIn"
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                aria-label="X (Twitter)"
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                aria-label="YouTube"
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <FooterColumn title="Solutions" items={COL_SOLUTIONS} />
            <FooterColumn title="Industries" items={COL_INDUSTRIES} />
            <FooterColumn title="Company" items={COL_COMPANY} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-6 text-xs text-fg-subtle md:flex-row md:items-center md:justify-between">
          <div>
            CIN: U74110DL2002PTC118146 · © {new Date().getFullYear()} Pyramid IT
            Consulting Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-fg">
              Privacy
            </a>
            <a href="#" className="hover:text-fg">
              Terms
            </a>
            <a href="#" className="hover:text-fg">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.2em] text-fg-subtle">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it.label}>
            <Link
              href={it.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
