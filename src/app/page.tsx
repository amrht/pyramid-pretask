import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Stats } from "@/components/Stats";
import { ValueProp } from "@/components/ValueProp";
import { Platform } from "@/components/Platform";
import { Services } from "@/components/Services";
import { Industries } from "@/components/Industries";
import { Testimonials } from "@/components/Testimonials";
import { Resources } from "@/components/Resources";
import { Pathways } from "@/components/Pathways";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pyramid Talent",
    legalName: "Pyramid IT Consulting Private Limited",
    url: "https://pyramidci.com/talent-home-page/",
    description:
      "Premium global talent solutions across staffing, technology and workforce transformation.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "D-25 & D-26, Sector 63",
      addressLocality: "Noida",
      postalCode: "201301",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-120-3592600",
      contactType: "customer service",
      email: "info@pyramidconsultinginc.com",
    },
    sameAs: [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main" className="relative">
        <Hero />
        <LogoMarquee />
        <Stats />
        <ValueProp />
        <Platform />
        <Services />
        <Industries />
        <Testimonials />
        <Resources />
        <Pathways />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
