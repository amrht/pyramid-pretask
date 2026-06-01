import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const SITE_URL = "https://pyramid-talent.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pyramid Talent — Global Talent Solutions for Enterprise Workforce Transformation",
    template: "%s | Pyramid Talent",
  },
  description:
    "Pyramid Talent connects industry leaders with the world's best talent. Enterprise staffing, direct hire, teams as a service, and employer of record — engineered for measurable outcomes.",
  keywords: [
    "global talent solutions",
    "enterprise staffing",
    "contract to hire",
    "direct hire",
    "teams as a service",
    "employer of record",
    "workforce transformation",
    "IT staffing",
    "Pyramid Talent",
  ],
  authors: [{ name: "Pyramid IT Consulting" }],
  creator: "Pyramid Talent",
  publisher: "Pyramid IT Consulting",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Pyramid Talent",
    title: "Pyramid Talent -Global Talent Solutions",
    description:
      "Enterprise-grade talent solutions: staffing, direct hire, managed teams and employer of record. Skills-first delivery across 10+ industries.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pyramid Talent — Global Talent Solutions",
    description:
      "Premium workforce solutions for enterprise leaders. Skills-first delivery across staffing, technology and transformation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrument.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-black focus:font-medium"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <div className="relative isolate overflow-x-clip">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
