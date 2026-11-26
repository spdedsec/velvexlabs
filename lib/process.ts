export type ProcessStep = {
  number: string;
  phaseId: string;
  phaseLabel: string;
  title: string;
  duration: string;
  summary: string;
  activities: string[];
  clientInput: string;
  deliverables: string[];
};

export type ProcessPhase = {
  id: string;
  number: string;
  title: string;
  objective: string;
  steps: ProcessStep[];
};

export type WorkingPrinciple = {
  title: string;
  detail: string;
};

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    id: "phase-alignment",
    number: "01",
    title: "Alignment & Direction",
    objective:
      "Establish commercial goals, technical constraints, and clear scope before a single pixel or line of application code is written.",
    steps: [
      {
        number: "01",
        phaseId: "phase-alignment",
        phaseLabel: "Alignment",
        title: "Discovery",
        duration: "Days 1–4",
        summary:
          "We start with the business mechanics, not a moodboard — clarifying what success looks like, who uses the product, and which constraints are real.",
        activities: [
          "Stakeholder kickoff interview & existing asset audit",
          "Technical constraint mapping (hosting, CMS, integrations, compliance)",
          "Success criteria and scope boundary definition",
        ],
        clientInput:
          "One 60-minute kickoff call plus existing docs, analytics access, or brand assets.",
        deliverables: ["Project brief & scope lock", "Technical constraint inventory"],
      },
      {
        number: "02",
        phaseId: "phase-alignment",
        phaseLabel: "Alignment",
        title: "Research",
        duration: "Week 1–2",
        summary:
          "Focused competitive review, audience behavior analysis, and domain checks so decisions rest on evidence rather than taste alone.",
        activities: [
          "Audit of 5–8 direct & adjacent market benchmarks",
          "User-flow friction review on any existing property",
          "Search intent, accessibility, and performance baseline audit",
        ],
        clientInput:
          "Feedback on customer objections and top questions prospects ask your team.",
        deliverables: ["Research synthesis notes", "Opportunity & friction map"],
      },
      {
        number: "03",
        phaseId: "phase-alignment",
        phaseLabel: "Alignment",
        title: "Strategy",
        duration: "Week 2",
        summary:
          "Positioning, sitemap, and technical architecture locked upfront — resolving priority trade-offs while changes are still cheap.",
        activities: [
          "Information architecture & dedicated route mapping",
          "Core messaging hierarchy and conversion path design",
          "Stack selection & milestone delivery schedule",
        ],
        clientInput:
          "Async review and sign-off on sitemap and project priorities.",
        deliverables: ["Approved sitemap & route plan", "Architecture & milestone schedule"],
      },
    ],
  },
  {
    id: "phase-design",
    number: "02",
    title: "Structure & Visual System",
    objective:
      "Validate hierarchy, copy, and interaction logic in low fidelity first, then build a cohesive design token system across every state.",
    steps: [
      {
        number: "04",
        phaseId: "phase-design",
        phaseLabel: "Design",
        title: "Wireframing",
        duration: "Week 3",
        summary:
          "Deliberately unstyled layout blueprints testing page flow, content density, and user paths before visual polish masks structural flaws.",
        activities: [
          "Low-fidelity structural layouts for every core template",
          "Real draft copy placement (no lorem ipsum filler)",
          "Mobile-first breakpoint & navigation flow verification",
        ],
        clientInput:
          "Review structural priority and confirm key content blocks.",
        deliverables: ["Annotated page wireframes", "Content specification sheet"],
      },
      {
        number: "05",
        phaseId: "phase-design",
        phaseLabel: "Design",
        title: "System Design",
        duration: "Weeks 4–5",
        summary:
          "Full typographic scale, color tokens, surface hierarchy, and interactive component states designed directly alongside engineering feasibility.",
        activities: [
          "Typography, spacing, and WCAG AA contrast token system",
          "High-fidelity layouts covering desktop, mobile, empty, and error states",
          "Motion & transition rules bounded by reduced-motion support",
        ],
        clientInput:
          "Structured review round on visual direction and key page comps.",
        deliverables: ["Complete UI system & tokens", "Approved page designs"],
      },
    ],
  },
  {
    id: "phase-engineering",
    number: "03",
    title: "Engineering & Verification",
    objective:
      "Translate approved systems into lean, semantic, fast production code tested continuously on real viewports.",
    steps: [
      {
        number: "06",
        phaseId: "phase-engineering",
        phaseLabel: "Engineering",
        title: "Development",
        duration: "Weeks 6–8",
        summary:
          "Modular, type-safe implementation built section by section in a live staging environment you can inspect throughout the build.",
        activities: [
          "Semantic HTML, TypeScript, and modular component architecture",
          "CMS, payment, or API route wiring with server-side validation",
          "Continuous deployment to password-free or private preview URLs",
        ],
        clientInput:
          "Weekly async walkthrough reviews on live staging builds.",
        deliverables: ["Live staging build", "Clean, documented Git repository"],
      },
      {
        number: "07",
        phaseId: "phase-engineering",
        phaseLabel: "Engineering",
        title: "Testing & QA",
        duration: "Week 9",
        summary:
          "Cross-browser, keyboard, screen-reader, and Core Web Vitals verification executed before launch rather than patched after.",
        activities: [
          "Desktop & mobile viewport testing across Chromium, Safari, and Firefox",
          "Keyboard-only navigation, focus ring, and contrast verification",
          "Metadata, OpenGraph, sitemap, robots, and form-delivery end-to-end checks",
        ],
        clientInput:
          "Final pre-launch UAT sign-off on the release candidate URL.",
        deliverables: ["Pre-launch QA checklist", "Performance & accessibility verification"],
      },
    ],
  },
  {
    id: "phase-launch",
    number: "04",
    title: "Launch & Continuity",
    objective:
      "Ship cleanly with zero downtime, hand over full repository ownership, and support the product as it grows.",
    steps: [
      {
        number: "08",
        phaseId: "phase-launch",
        phaseLabel: "Launch",
        title: "Deployment",
        duration: "Launch Week",
        summary:
          "Controlled DNS cutover, environment secret verification, redirect mapping, and rollback readiness so launch day stays quiet.",
        activities: [
          "Production environment, SSL, and DNS cutover",
          "301 redirect verification and search console submission",
          "Post-deploy smoke checks across forms, APIs, and analytics",
        ],
        clientInput:
          "Registrar/hosting access confirmation during the scheduled cutover window.",
        deliverables: ["Production deployment", "Handoff & operator documentation"],
      },
      {
        number: "09",
        phaseId: "phase-launch",
        phaseLabel: "Launch",
        title: "Stewardship",
        duration: "Ongoing (Optional)",
        summary:
          "Optional maintenance for dependency security, uptime monitoring, and incremental iteration — offered cleanly, never forced.",
        activities: [
          "Monthly dependency & security patch reviews",
          "Core Web Vitals regression monitoring",
          "Scoped feature additions and editorial layout expansions",
        ],
        clientInput:
          "Async requests whenever priorities shift or new initiatives launch.",
        deliverables: ["Monthly health report", "Priority engineering bank"],
      },
    ],
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    title: "Async-first, zero meeting bloat",
    detail:
      "Written updates, recorded walkthroughs, and live preview links replace status-check calls. Calls happen when a real decision benefits from live discussion.",
  },
  {
    title: "Staging links from week one of build",
    detail:
      "You never wait until the final week to click around the actual product. Every milestone ships to a real preview URL for direct feedback.",
  },
  {
    title: "Single-team accountability",
    detail:
      "The people designing the typography and spacing are the same engineers writing the components and reviewing the bundle budget.",
  },
  {
    title: "Full code & asset ownership",
    detail:
      "On final payment, you own the Git repository, design tokens, domain config, and content schemas outright — zero proprietary lock-in.",
  },
];
