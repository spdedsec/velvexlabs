export type PricingTier = {
  name: string;
  slug: string;
  startingAt: string;
  timeline: string;
  idealFor: string;
  description: string;
  includes: string[];
};

export type PricingGroup = {
  title: string;
  tiers: PricingTier[];
};

export const PRICING_GROUPS: PricingGroup[] = [
  {
    title: "Identity",
    tiers: [
      {
        name: "Brand identity",
        slug: "brand-identity",
        startingAt: "₹25,000",
        timeline: "7–10 days",
        idealFor: "Early-stage teams needing an authoritative visual baseline.",
        description:
          "A complete visual system for a business that needs to look credible now, not eventually.",
        includes: [
          "Logo system — primary, secondary, mark",
          "Color and type token system",
          "Practical brand usage guidelines",
          "Core vector & web asset library",
        ],
      },
      {
        name: "Brand strategy + identity",
        slug: "brand-strategy-identity",
        startingAt: "₹65,000",
        timeline: "2–3 weeks",
        idealFor: "Companies repositioning before a major product or market push.",
        description:
          "For a rebrand where positioning and messaging are still open questions, not just the visuals.",
        includes: [
          "Positioning and messaging workshop",
          "Competitive and audience research",
          "Full identity and typographic system",
          "Comprehensive brand guidelines",
        ],
      },
    ],
  },
  {
    title: "Design & engineering",
    tiers: [
      {
        name: "Landing page",
        slug: "landing-page",
        startingAt: "₹14,000",
        timeline: "3–4 days",
        idealFor: "Product launches, waitlists, or focused campaign destinations.",
        description: "One focused page, built around a single clear decision.",
        includes: [
          "Single-page design and semantic build",
          "Copy structure & hierarchy review",
          "Mobile-first responsive layout",
          "Validated contact or lead integration",
        ],
      },
      {
        name: "Business or portfolio website",
        slug: "business-website",
        startingAt: "₹40,000",
        timeline: "10–14 days",
        idealFor: "Studios, advisories, and teams replacing generic templates.",
        description: "A custom multi-page site — not a theme with your logo dropped in.",
        includes: [
          "5–12 custom-designed pages",
          "CMS setup for self-managed content",
          "Technical SEO & structured data built in",
          "WCAG AA contrast and keyboard accessibility",
        ],
      },
      {
        name: "E-commerce",
        slug: "ecommerce",
        startingAt: "₹65,000",
        timeline: "2–3 weeks",
        idealFor: "Independent brands moving past off-the-shelf theme ceilings.",
        description: "A storefront engineered around your actual product, not template clutter.",
        includes: [
          "Custom storefront design and build",
          "Checkout, cart state, and payment wiring",
          "Product and inventory workflow setup",
          "Strict pre-launch performance budget",
        ],
      },
      {
        name: "Custom web application",
        slug: "custom-web-app",
        startingAt: "₹1,10,000",
        timeline: "3–5 weeks",
        idealFor: "Teams replacing fragile spreadsheets or building proprietary tools.",
        description: "Purpose-built software for a specific workflow, not an adapted template.",
        includes: [
          "Product design and technical architecture",
          "Custom frontend & API implementation",
          "Database, auth, and third-party integrations",
          "Cross-browser and end-to-end QA",
        ],
      },
    ],
  },
  {
    title: "Performance & care",
    tiers: [
      {
        name: "Performance & SEO audit",
        slug: "performance-seo-audit",
        startingAt: "₹8,000",
        timeline: "48 hours",
        idealFor: "Live sites experiencing sluggish loads or weak search indexing.",
        description:
          "A concrete, prioritized engineering report of what is actually slowing a site down or hiding it from search.",
        includes: [
          "Core Web Vitals & bundle-bloat trace",
          "Technical SEO & schema audit",
          "Prioritized fix list with effort estimates",
        ],
      },
      {
        name: "Ongoing maintenance",
        slug: "maintenance",
        startingAt: "₹6,000/month",
        timeline: "Monthly retainer (48h SLA)",
        idealFor: "Shipped products requiring steady updates without agency overhead.",
        description:
          "Dependable post-launch stewardship — dependency updates, monitoring, and scoped refinements without a fresh contract each time.",
        includes: [
          "Security and dependency patches",
          "Uptime and delivery monitoring",
          "Monthly bank of scoped engineering changes",
        ],
      },
    ],
  },
];

export const PRICING_STANDARDS = [
  {
    label: "Payment structure",
    detail: "40% at kickoff, 30% on approved design system, 30% prior to production launch.",
  },
  {
    label: "Fixed-quote policy",
    detail: "Every project receives a written fixed-fee proposal after discovery — zero surprise hourly overruns.",
  },
  {
    label: "Full ownership",
    detail: "100% of source repositories, design assets, and domain infrastructure transfer to you on completion.",
  },
];
