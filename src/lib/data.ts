import {
  Briefcase,
  GraduationCap,
  Users,
  ShieldCheck,
  Plane,
  Banknote,
  Radio,
  Flame,
  HeartPulse,
  Umbrella,
  Microscope,
  Factory,
  ShoppingBag,
  Cpu,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Why Pyramid", href: "#why" },
  { label: "Insights", href: "#insights" },
] as const;

export const STATS = [
  {
    value: 400,
    suffix: "+",
    label: "Enterprise clients",
    description: "Trusted by Fortune-listed leaders across continents.",
  },
  {
    value: 800,
    suffix: "+",
    label: "Specialist recruiters",
    description: "A delivery engine purpose-built for skill-first hiring.",
  },
  {
    value: 10000,
    suffix: "+",
    label: "Annual placements",
    description: "Roles filled across IT, engineering and business functions.",
  },
  {
    value: 95,
    suffix: "%",
    label: "Assignment completion",
    description: "Measured retention through leading consultant care.",
  },
] as const;

export type Service = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    id: "contract",
    title: "Contract & Contract-to-hire",
    tagline: "Augment with agility",
    description:
      "Hire vetted talent to scale project teams, then convert top performers to full-time roles after a structured skills review.",
    bullets: ["Skills-first vetting", "48–72hr submission SLAs", "Frictionless conversion"],
    icon: Briefcase,
  },
  {
    id: "direct",
    title: "Direct hire",
    tagline: "Hard-to-find, hired",
    description:
      "Fill mission-critical full-time roles with talent sourced from a curated global network — so leaders stay focused on the core business.",
    bullets: ["Executive & specialist search", "Global passive pipelines", "Outcome-based engagements"],
    icon: GraduationCap,
  },
  {
    id: "teams",
    title: "Teams as a Service",
    tagline: "Capability, on demand",
    description:
      "Deploy a managed team with the exact mix of skills to ship outcomes — modernization, data, AI/ML, cloud and digital products.",
    bullets: ["Pod-based delivery", "Outcome SLAs", "Onshore / nearshore / offshore"],
    icon: Users,
  },
  {
    id: "eor",
    title: "Employer of record",
    tagline: "Compliant in every market",
    description:
      "One partner, one contract — to onboard, pay and stay compliant across global jurisdictions, with automation that scales with you.",
    bullets: ["50+ countries", "Automated onboarding", "Local compliance built-in"],
    icon: ShieldCheck,
  },
];

export type Industry = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
};

export const INDUSTRIES: Industry[] = [
  {
    id: "aviation",
    name: "Aviation & Transportation",
    shortName: "Aviation",
    description:
      "Onshore, nearshore and offshore delivery — engineered to minimize downtime and modernize operations on the ground and in the air.",
    highlights: ["MRO & fleet operations", "Avionics & embedded systems", "Logistics platforms"],
    icon: Plane,
  },
  {
    id: "bfsi",
    name: "Banking & Financial Services",
    shortName: "BFSI",
    description:
      "Skills-first delivery for the regulated edge — combining innovation with the rigor required to ship safely at scale.",
    highlights: ["Core banking modernization", "Risk, compliance & fraud", "Wealth & capital markets tech"],
    icon: Banknote,
  },
  {
    id: "communications",
    name: "Communications",
    shortName: "Telecom",
    description:
      "Build and maintain the infrastructure that powers the next generation of network speed, scale and reliability.",
    highlights: ["5G & RAN engineering", "Network virtualization", "Customer experience platforms"],
    icon: Radio,
  },
  {
    id: "energy",
    name: "Energy & Natural Resources",
    shortName: "Energy",
    description:
      "Talent for the decarbonization era — accelerating recruitment cycles and lifting retention through leading consultant care.",
    highlights: ["Renewables & storage", "Smart grid & utilities", "Upstream digital ops"],
    icon: Flame,
  },
  {
    id: "healthcare",
    name: "Healthcare",
    shortName: "Healthcare",
    description:
      "Workforce solutions purpose-built for an industry where human judgment meets scientific data — Joint Commission ID #: 711373.",
    highlights: ["Clinical & allied health", "Payer & provider tech", "Health data interoperability"],
    icon: HeartPulse,
  },
  {
    id: "insurance",
    name: "Insurance",
    shortName: "Insurance",
    description:
      "Hire qualified, certified talent quickly — and stay ahead of an evolving regulatory landscape with adaptable solutions.",
    highlights: ["Underwriting modernization", "Claims & policy admin", "Actuarial analytics"],
    icon: Umbrella,
  },
  {
    id: "lifesciences",
    name: "Life Sciences",
    shortName: "Life Sciences",
    description:
      "Specialized, vetted talent across therapeutic areas — supported by consultant engagement that protects retention and IP.",
    highlights: ["Clinical trials & R&D", "Biotech & pharma manufacturing", "Regulatory affairs"],
    icon: Microscope,
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    shortName: "Manufacturing",
    description:
      "Workforce solutions to lift operational efficiency and resilience — accelerating growth in the Industry 4.0 era.",
    highlights: ["Smart factory & IIoT", "PLM & supply chain", "Quality & MES"],
    icon: Factory,
  },
  {
    id: "retail",
    name: "Retail",
    shortName: "Retail",
    description:
      "IT and engineering talent for retailers navigating digital disruption — from legacy modernization to omnichannel and AI-led CX.",
    highlights: ["eCommerce & DTC", "Order management & logistics", "Personalization & data"],
    icon: ShoppingBag,
  },
  {
    id: "technology",
    name: "Technology",
    shortName: "Technology",
    description:
      "Keep pace with rapid change — bridge skills gaps, ship faster and optimize cost with talent that is built for what's next.",
    highlights: ["AI/ML & data platforms", "Cloud & platform engineering", "Cybersecurity"],
    icon: Cpu,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  org: string;
  type: "Client" | "Consultant";
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Pyramid Talent brings value to our partnership by providing hard-to-find skills and resources. Their flexible delivery models bring significant value to the table.",
    name: "Vice President",
    role: "Information Technology",
    org: "Insurance Underwriting Company",
    type: "Client",
  },
  {
    quote:
      "Job opportunities with technology giants, supportive teams, growth, competitive compensation — and a fair, unbiased work culture.",
    name: "Xiangyu W.",
    role: "Consultant",
    org: "Technology Practice",
    type: "Consultant",
  },
  {
    quote:
      "A valued supplier across technologies and locations — Pyramid Talent has a strong reputation as a partner for high-quality technology and talent solutions.",
    name: "Vice President",
    role: "Procurement",
    org: "Logistics (Healthcare)",
    type: "Client",
  },
  {
    quote:
      "Highly professional, seamless communication. Working with Pyramid Talent has been one of the best experiences I've had in my career.",
    name: "Nancy P.",
    role: "Consultant",
    org: "Engineering Practice",
    type: "Consultant",
  },
  {
    quote:
      "They helped us create one of the best development teams I've been associated with. Productive, competent, professional — an integral part of our project.",
    name: "Project Manager",
    role: "Software Development",
    org: "Technology Company",
    type: "Client",
  },
  {
    quote:
      "Pyramid found a role that complemented my skills at a forward-thinking organization. Flexible hours, great culture — and a genuinely supportive team.",
    name: "Aftab T.",
    role: "Consultant",
    org: "Cloud & Platform",
    type: "Consultant",
  },
];

export type Resource = {
  type: "Blog" | "Case Study" | "Report";
  title: string;
  excerpt: string;
  readTime: string;
};

export const RESOURCES: Resource[] = [
  {
    type: "Blog",
    title: "Breaking Barriers: The Skills-first Hiring Revolution",
    excerpt:
      "The invisible barriers in hiring — and the business case for moving from credentials to capabilities.",
    readTime: "6 min read",
  },
  {
    type: "Case Study",
    title: "Mainframe Workforce Uncertainty for a Leading Systems Integrator",
    excerpt:
      "How a leading SI hired mainframe experts, upskilled in-house teams and built a long-term retention strategy.",
    readTime: "Case study",
  },
  {
    type: "Blog",
    title: "2026 Industry Trends: The Future of Talent and Workforce Solutions",
    excerpt:
      "The trends reshaping how enterprise leaders build, buy and borrow talent in the year ahead.",
    readTime: "8 min read",
  },
  {
    type: "Report",
    title: "Teams as a Service: Build Expert Teams Tailored to Your Needs",
    excerpt:
      "A streamlined, flexible delivery model to optimize product development and reduce total cost of ownership.",
    readTime: "Whitepaper",
  },
];

export const PARTNER_LOGOS = [
  "ASA",
  "TechServe",
  "SIA",
  "NACCB",
  "ISO 9001",
  "Joint Commission",
  "Inc. 5000",
  "AWS Partner",
  "Microsoft Partner",
  "Google Cloud",
  "ServiceNow",
  "Salesforce",
];
