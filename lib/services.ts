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
    subtitle: "Visual foundations built to hold together across print, web, and product.",
    services: [
      {
        name: "Branding",
        description:
          "Naming support, typographic and color systems, wordmarks, and practical brand guidelines designed for real digital use.",
        deliverables: ["Logo & mark suite", "Color & type tokens", "Usage guidelines"],
        timeline: "3–6 weeks",
        pricingReference: "From $6,500",
      },
    ],
  },
  {
    id: "design-development",
    title: "Design & Engineering",
    subtitle: "Custom websites and web applications built in one unified studio workflow.",
    services: [
      {
        name: "Website design",
        description:
          "Information architecture, wireframes, interface design, and component systems engineered for clarity and legibility.",
        deliverables: ["Sitemap & wireframes", "Responsive UI system", "Interactive states"],
        timeline: "3–5 weeks",
        pricingReference: "Included in web builds",
      },
      {
        name: "Website development",
        description:
          "Semantic, type-safe production builds in Next.js and TypeScript — fast first paint, zero bloated page builders.",
        deliverables: ["Production codebase", "SEO & metadata setup", "CMS integration"],
        timeline: "4–8 weeks",
        pricingReference: "From $9,500",
      },
      {
        name: "Custom web applications",
        description:
          "Purpose-built software, client portals, and internal dashboards tailored to your exact operational workflow.",
        deliverables: ["System architecture", "Auth & database wiring", "Automated tests"],
        timeline: "8–14 weeks",
        pricingReference: "From $24,000",
      },
      {
        name: "Portfolio & business websites",
        description:
          "Authoritative multi-page sites for studios, advisories, and growing companies where credibility is the primary product.",
        deliverables: ["5–12 custom pages", "Self-managed CMS", "WCAG AA verification"],
        timeline: "5–8 weeks",
        pricingReference: "From $9,500",
      },
      {
        name: "Landing pages",
        description:
          "Focused single-purpose pages structured around one clear decision and fast conversion without visual noise.",
        deliverables: ["Copy hierarchy", "Responsive build", "Form & analytics wiring"],
        timeline: "2–3 weeks",
        pricingReference: "From $3,200",
      },
      {
        name: "E-commerce",
        description:
          "Headless and custom storefronts built around product photography, clean cart state, and frictionless checkout.",
        deliverables: ["Custom storefront", "Checkout integration", "Performance budget"],
        timeline: "8–12 weeks",
        pricingReference: "From $16,000",
      },
      {
        name: "Website redesign",
        description:
          "Rebuilding an existing property from the ground up while preserving hard-won search equity and URL structure.",
        deliverables: ["Audit & redirect map", "New design system", "Zero-downtime launch"],
        timeline: "5–9 weeks",
        pricingReference: "From $9,500",
      },
    ],
  },
  {
    id: "growth-care",
    title: "Performance & Stewardship",
    subtitle: "Measured engineering hygiene that keeps shipped products fast and reliable.",
    services: [
      {
        name: "Performance & SEO audit",
        description:
          "A concrete engineering teardown of bundle bloat, Core Web Vitals bottlenecks, metadata gaps, and crawlability issues.",
        deliverables: ["CWV diagnostic report", "Prioritized fix backlog", "Implementation optional"],
        timeline: "1–2 weeks",
        pricingReference: "From $2,400",
      },
      {
        name: "Ongoing maintenance",
        description:
          "Dependable post-launch care — security updates, uptime checks, and scoped monthly refinements without starting a new contract.",
        deliverables: ["Security patches", "Uptime & error checks", "Monthly change bank"],
        timeline: "Monthly",
        pricingReference: "From $650/month",
      },
      {
        name: "Deployment & infrastructure",
        description:
          "Clean domain cutovers, SSL, CI/CD pipelines, transactional email verification, and rollback-safe production releases.",
        deliverables: ["CI/CD configuration", "DNS & email SPF/DKIM", "Runbook documentation"],
        timeline: "1 week",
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
        timeline: "3–6 weeks",
        pricingReference: "Scoped per workflow",
      },
      {
        name: "Workflow automation",
        description:
          "Connecting CRM, billing, email, and internal tools via reliable webhooks and background jobs to eliminate copy-paste ops.",
        deliverables: ["Webhook pipelines", "Idempotent job handlers", "Failure alerting"],
        timeline: "2–5 weeks",
        pricingReference: "Scoped per workflow",
      },
    ],
  },
];
