export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/velvexlabs" },
  { label: "LinkedIn", href: "https://linkedin.com/company/velvexlabs" },
  { label: "X", href: "https://x.com/velvexlabs" },
];

export const CONTACT_EMAIL = "hello@velvexlabs.in";
export const CONTACT_DESTINATION_EMAIL = "spdedsec@hotmail.com";

export const AVAILABILITY_NOTE =
  "Booking select client engagements for Q4 2026 & Q1 2027.";

export const PROJECT_TYPES = [
  "Branding & visual identity",
  "Website design & development",
  "Custom web application",
  "E-commerce",
  "Performance & SEO audit",
  "Ongoing maintenance",
  "Automation & AI integration",
  "Something else",
] as const;

export const BUDGET_RANGES = [
  "Under ₹15,000",
  "₹15,000 – ₹40,000",
  "₹40,000 – ₹75,000",
  "₹75,000 – ₹1,25,000+",
  "Ongoing monthly care (₹6,000/mo+)",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "48 hours – 1 week",
  "1–2 weeks",
  "2–5 weeks",
  "Flexible / exploratory",
] as const;

export const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  Branding: "Branding & visual identity",
  "Brand identity": "Branding & visual identity",
  "Brand strategy + identity": "Branding & visual identity",
  "Website design": "Website design & development",
  "Website development": "Website design & development",
  "Website design & development": "Website design & development",
  "Portfolio & business websites": "Website design & development",
  "Business or portfolio website": "Website design & development",
  "Landing page": "Website design & development",
  "Landing pages": "Website design & development",
  "Website redesign": "Website design & development",
  "Custom web application": "Custom web application",
  "Custom web applications": "Custom web application",
  "E-commerce": "E-commerce",
  "Performance & SEO audit": "Performance & SEO audit",
  "Ongoing maintenance": "Ongoing maintenance",
  "Deployment & infrastructure": "Something else",
  "AI integration": "Automation & AI integration",
  "Workflow automation": "Automation & AI integration",
};

export const FAQ_ITEMS = [
  {
    question: "What does a typical project cost?",
    answer:
      "Scope sets the investment — Performance & SEO audits start at ₹8,000, landing pages at ₹14,000, brand identity at ₹25,000, custom business or portfolio sites at ₹40,000, e-commerce or brand strategy + identity builds at ₹65,000, and custom web applications at ₹1,10,000. Ongoing maintenance starts at ₹6,000/month. We issue a fixed written quote after discovery.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Performance & SEO audits deliver in 48 hours. Focused landing pages take 3–4 days, brand identity systems take 7–10 days, business websites take 10–14 days, e-commerce and strategy + identity builds take 2–3 weeks, and custom web applications take 3–5 weeks.",
  },
  {
    question: "Do you work with clients outside your own time zone?",
    answer:
      "Yes. Our workflow is designed to be async-first with written milestone briefs and live staging links, supplemented by overlapping video calls for kickoff and key reviews.",
  },
  {
    question: "Who owns the code and design files after launch?",
    answer:
      "You do. Upon final payment, the complete Git repository, design tokens, assets, and deployment configuration belong outright to your team.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes — as an optional ₹6,000/month retainer with a 48-hour SLA covering security patches, uptime and delivery monitoring, and a monthly bank of scoped refinements. If your team prefers to manage everything in-house at launch, we hand over complete documentation cleanly.",
  },
];
