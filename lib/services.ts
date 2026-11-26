export type Service = {
  name: string;
  description: string;
  deliverables: string[];
  timeline: string;
  pricingReference: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  subtitle: string;
  services: Service[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "identity",
    title: "Identity & Systems",
    subtitle: "Visual and positioning foundations built to hold together across web and product.",
    services: [
      {
        name: "Branding",
        description:
          "Complete visual identity systems — primary/secondary marks, color and type tokens, and practical guidelines — or full positioning strategy + identity for rebrands.",
        deliverables: [
          "Logo system & asset library",
          "Color & type token system",
          "Brand usage guidelines",
        ],
        timeline: "7–10 days (strategy: 2–3 weeks)",
        pricingReference: "From ₹25,000",
      },
    ],
  },
  {
    id: "design-development",
    title: "Design & Engineering",
    subtitle: "Custom websites, storefronts, and web applications built in one unified studio workflow.",
    services: [
      {
        name: "Website design",
        description:
          "Information architecture, wireframes, responsive UI systems, and component states engineered for clarity, contrast, and speed.",
        deliverables: ["Sitemap & wireframes", "Responsive UI system", "Interactive states"],
        timeline: "4–7 days",
        pricingReference: "Included in web builds",
      },
      {
        name: "Website development",
        description:
          "Semantic, type-safe production builds in Next.js and TypeScript — fast first paint, clean SEO metadata, and zero bloated page builders.",
        deliverables: ["Production codebase", "SEO & structured data", "CMS integration"],
        timeline: "10–14 days",
        pricingReference: "From ₹40,000",
      },
      {
        name: "Custom web applications",
        description:
          "Purpose-built software, client portals, and operational tools engineered for your exact workflow — never an adapted generic template.",
        deliverables: ["Product & system architecture", "Frontend, API & auth wiring", "Cross-browser & E2E QA"],
        timeline: "3–5 weeks",
        pricingReference: "From ₹1,10,000",
      },
      {
        name: "Portfolio & business websites",
        description:
          "Custom 5–12 page sites for studios, advisories, and growing teams replacing generic templates with durable credibility.",
        deliverables: ["5–12 custom pages", "Self-managed CMS", "WCAG AA verification"],
        timeline: "10–14 days",
        pricingReference: "From ₹40,000",
      },
      {
        name: "Landing pages",
        description:
          "One focused single-purpose page structured around a clear decision — built for launches, waitlists, or targeted campaigns.",
        deliverables: ["Copy structure review", "Mobile-first build", "Validated lead integration"],
        timeline: "3–4 days",
        pricingReference: "From ₹14,000",
      },
      {
        name: "E-commerce",
        description:
          "Custom storefronts engineered around your product photography, resilient cart/checkout state, and strict pre-launch performance budgets.",
        deliverables: ["Custom storefront build", "Checkout & payment wiring", "Inventory workflow setup"],
        timeline: "2–3 weeks",
        pricingReference: "From ₹65,000",
      },
      {
        name: "Website redesign",
        description:
          "Rebuilding an existing property from the ground up while preserving hard-won search equity and clean URL redirects.",
        deliverables: ["Audit & redirect map", "New design system", "Zero-downtime launch"],
        timeline: "10–14 days",
        pricingReference: "From ₹40,000",
      },
    ],
  },
  {
    id: "growth-care",
    title: "Performance & Stewardship",
    subtitle: "Fast engineering diagnostics and dependable post-launch care with a 48-hour SLA.",
    services: [
      {
        name: "Performance & SEO audit",
        description:
          "A concrete, prioritized engineering report tracing Core Web Vitals bottlenecks, bundle bloat, and technical SEO gaps blocking search visibility.",
        deliverables: ["CWV & bundle-bloat trace", "Technical SEO & schema audit", "Prioritized fix list"],
        timeline: "48 hours",
        pricingReference: "From ₹8,000",
      },
      {
        name: "Ongoing maintenance",
        description:
          "Dependable post-launch stewardship — security patches, uptime and delivery monitoring, and a monthly bank of scoped refinements without a fresh contract each time.",
        deliverables: ["Security & dependency patches", "Uptime & delivery monitoring", "Monthly change bank"],
        timeline: "Monthly retainer (48h SLA)",
        pricingReference: "From ₹6,000/month",
      },
      {
        name: "Deployment & infrastructure",
        description:
          "Clean domain cutovers, SSL, CI/CD pipelines, transactional email SPF/DKIM verification, and rollback-safe production releases.",
        deliverables: ["CI/CD configuration", "DNS & email SPF/DKIM", "Runbook documentation"],
        timeline: "24–48 hours",
        pricingReference: "Included or standalone",
      },
    ],
  },
  {
    id: "emerging",
    title: "Automation & Applied AI",
    subtitle: "Practical software automation where it measurably removes manual work.",
    services: [
      {
        name: "AI integration",
        description:
          "Integrating structured LLM extraction, search, or document classification where deterministic rules fall short.",
        deliverables: ["Evaluation harness", "Prompt & schema guardrails", "Cost & latency limits"],
        timeline: "1–3 weeks",
        pricingReference: "Scoped per workflow",
      },
      {
        name: "Workflow automation",
        description:
          "Connecting CRM, billing, email, and internal tools via reliable webhooks and background jobs to eliminate copy-paste ops.",
        deliverables: ["Webhook pipelines", "Idempotent job handlers", "Failure alerting"],
        timeline: "1–2 weeks",
        pricingReference: "Scoped per workflow",
      },
    ],
  },
];
