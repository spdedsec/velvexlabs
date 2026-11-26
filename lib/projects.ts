export type ProjectCategory = "client" | "concept";

export type ProjectSwatch = {
  label: string;
  hex: string;
};

export type CaseStudyContent = {
  problem: string;
  research: string;
  solution: string;
  process: string;
  technicalImplementation: string;
  outcome: string;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  clientType: string;
  tagline: string;
  year: string;
  timeline: string;
  featured?: boolean;
  role: string[];
  deliverables: string[];
  stack: string[];
  accent: string;
  palette: ProjectSwatch[];
  caseStudy: CaseStudyContent;
};

export const PROJECTS: Project[] = [
  {
    slug: "velvex",
    name: "Velvex Labs",
    category: "client",
    clientType: "Internal Flagship",
    tagline: "Our own brand identity, editorial architecture, and production web build.",
    year: "2026",
    timeline: "6 weeks",
    role: ["Brand identity", "Web design", "Engineering"],
    deliverables: [
      "Design token system",
      "Editorial multi-page architecture",
      "WCAG AA light & dark themes",
      "Transactional contact pipeline",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    accent: "#6B5142",
    palette: [
      { label: "Rag Paper", hex: "#F2EDE4" },
      { label: "Charcoal Ink", hex: "#1F1B16" },
      { label: "Walnut", hex: "#6B5142" },
    ],
    caseStudy: {
      problem:
        "We didn't have a site of our own that reflected how we actually work. What existed was a placeholder — the kind of thing every studio tells clients they'll get around to fixing. Prospects judge a studio's craft by its own site before they read a single case study.",
      research:
        "We audited dozens of studio sites and found most converge on one of two defaults — dark pages wrapped in neon gradients, or heavy scroll-hijacked showcases that stall on mobile. Neither demonstrated discipline; both hid thin substance behind motion tricks.",
      solution:
        "We built the site as proof of process rather than a brochure: an editorial ink-and-paper system, dedicated routes for every core question a client asks (work, services, working flow, pricing, privacy), and zero decorative JavaScript bloat.",
      process:
        "We ran our own methodology on ourselves: positioning and content architecture first, design tokens locked in code before individual routes were assembled, and every interactive flow verified end to end.",
      technicalImplementation:
        "Next.js App Router with React Server Components by default, a CSS-variable token system driving both light and dark modes without hydration flash, an IntersectionObserver running-head rail, and a validated Resend intake API.",
      outcome:
        "The site now operates as a fast, verifiable demonstration of our actual engineering standards — sub-second route transitions, full keyboard navigation, and transparent scope documentation.",
    },
  },
  {
    slug: "celestia-clothing",
    name: "Celestia Clothing",
    category: "client",
    clientType: "Apparel & Commerce",
    tagline: "A minimal e-commerce storefront for a premium clothing brand.",
    year: "2025",
    timeline: "10 weeks",
    featured: true,
    role: ["Web design", "Frontend engineering"],
    deliverables: [
      "Custom storefront UI",
      "Editorial lookbook & PDPs",
      "Slide-over bag drawer",
      "Responsive image pipeline",
    ],
    stack: ["Next.js", "Shopify Hydrogen", "TypeScript"],
    accent: "#5C644C",
    palette: [
      { label: "Raw Linen", hex: "#EFECE6" },
      { label: "Moss", hex: "#5C644C" },
      { label: "Obsidian", hex: "#181816" },
    ],
    caseStudy: {
      problem:
        "Celestia's previous storefront ran on a generic Shopify theme. Considered, minimal garments at a premium price point were competing visually with template banners and promotional chrome identical to mass-market stores.",
      research:
        "Session reviews showed high mobile product-page exits despite healthy acquisition traffic. Comparing independent apparel houses confirmed a consistent pattern: higher-trust storefronts remove promotional clutter and give garment photography room to breathe.",
      solution:
        "A stripped-back storefront with a single-line navigation bar, uncluttered product pages built around full-bleed textile imagery, and an instant cart drawer without upsell popups.",
      process:
        "We wireframed directly against real campaign photography from day one so pacing and aspect-ratio crops stayed faithful to the garments. Navigation categories were pruned based on actual customer paths rather than internal merchandising tags.",
      technicalImplementation:
        "Built on Next.js with Shopify Hydrogen as the headless commerce layer, a custom stateful bag drawer avoiding full-page reloads at checkout intent, and explicit image dimensions to eliminate layout shift.",
      outcome:
        "A storefront where the garments carry the brand story rather than competing with template UI. Client-owned conversion metrics are added directly by Celestia during post-launch reviews.",
    },
  },
  {
    slug: "aadeo-foundation",
    name: "Aadeo Foundation",
    category: "client",
    clientType: "Nonprofit & Public Impact",
    tagline: "A donation and impact platform engineered around transparency and accessibility.",
    year: "2024",
    timeline: "8 weeks",
    featured: true,
    role: ["Web design", "Engineering", "Accessibility"],
    deliverables: [
      "Impact ledger & case index",
      "Accessible donation flow",
      "Sanity CMS editorial workflow",
      "WCAG AA compliance audit",
    ],
    stack: ["Next.js", "Sanity CMS", "TypeScript"],
    accent: "#646B54",
    palette: [
      { label: "Warm Chalk", hex: "#F5F2EB" },
      { label: "Sage", hex: "#646B54" },
      { label: "Slate Ink", hex: "#1F2421" },
    ],
    caseStudy: {
      problem:
        "Aadeo's field impact was real but buried inside downloadable annual PDFs. Donors had no direct path from choosing a contribution to seeing the specific community work it funded.",
      research:
        "Nonprofit benchmarks showed visitors treat broad aggregate numbers with skepticism, while specific, documented program reports build durable trust. Accessibility across assistive devices and low-bandwidth mobile connections was also non-negotiable.",
      solution:
        "A donation workflow paired directly with sourced program stories, clear fund-allocation breakdowns, and semantic, keyboard-first UI engineered for accessibility from the first component.",
      process:
        "We structured program reporting schemas with Aadeo's team before designing page layouts, then ran continuous keyboard, screen-reader, and contrast checks across every milestone.",
      technicalImplementation:
        "Next.js paired with Sanity CMS so non-technical staff publish verified field updates independently, backed by accessible native HTML controls and strict AA color contrast tokens.",
      outcome:
        "Donors see a direct line from contribution to field outcome, and Aadeo's staff maintains every program report without engineering bottlenecks.",
    },
  },
  {
    slug: "commerce-platform",
    name: "E-Commerce Platform",
    category: "client",
    clientType: "Multi-Category Retail",
    tagline: "A scalable commerce platform with a consolidated checkout architecture.",
    year: "2025",
    timeline: "14 weeks",
    featured: true,
    role: ["Product design", "Full-stack engineering"],
    deliverables: [
      "Checkout funnel redesign",
      "Catalog information architecture",
      "Reusable UI component library",
      "Backend order validation",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    accent: "#6B5142",
    palette: [
      { label: "Alabaster", hex: "#F4F1EC" },
      { label: "Walnut", hex: "#6B5142" },
      { label: "Graphite", hex: "#23201D" },
    ],
    caseStudy: {
      problem:
        "Years of incremental feature additions left the checkout flow fragmented across redundant steps, repetitive address inputs, and navigation menus mirroring internal database tables rather than shopper intent.",
      research:
        "Funnel telemetry pinpointed the steepest drop-off inside mobile checkout steps where users had to re-enter billing and shipping fields the browser already held.",
      solution:
        "A consolidated single-flow checkout with browser-autofill semantics, paired with a catalog navigation hierarchy rebuilt around how buyers actually filter and compare SKUs.",
      process:
        "We shipped and verified the checkout architecture first as the highest-leverage bottleneck, then rolled out the catalog taxonomy and shared component primitives.",
      technicalImplementation:
        "Next.js frontend backed by Node.js services and PostgreSQL, with strict server-side price/inventory verification and modular UI primitives built to scale across new categories.",
      outcome:
        "A noticeably shorter, resilient purchase path designed to absorb future catalog expansion without recurring structural rewrites.",
    },
  },
  {
    slug: "lumen-ai",
    name: "Lumen AI",
    category: "concept",
    clientType: "Enterprise Workflow Concept",
    tagline: "Clear, non-abstract product storytelling for enterprise workflow automation.",
    year: "2026",
    timeline: "4 weeks",
    featured: true,
    role: ["Product design", "Frontend engineering"],
    deliverables: [
      "Interactive workflow diagram",
      "Security & compliance architecture",
      "Design system & marketing site",
    ],
    stack: ["Next.js", "TypeScript", "SVG Architecture"],
    accent: "#6B5142",
    palette: [
      { label: "Stone", hex: "#EDE8DF" },
      { label: "Copper", hex: "#8A6B58" },
      { label: "Deep Ink", hex: "#191714" },
    ],
    caseStudy: {
      problem:
        "Enterprise AI software sites routinely hide behind vague promises ('transform your operations') without ever showing what happens to an actual document, ticket, or approval queue.",
      research:
        "Reviewing competing enterprise automation sites revealed widespread generic copy and heavy looping videos, while concrete step-by-step operational transparency was rare enough to stand out immediately.",
      solution:
        "A product narrative anchored around one concrete end-to-end automation path, giving security posture, audit trails, and failure handling equal weight alongside speed.",
      process:
        "We worked backward from a real operational handoff scenario and shaped every layout block to prove the mechanics cleanly before writing marketing copy.",
      technicalImplementation:
        "Next.js and TypeScript featuring crisp, accessible vector workflow diagrams instead of multi-megabyte video embeds, ensuring instant legibility across viewports.",
      outcome:
        "Demonstrates how technical products earn enterprise trust through specificity and restraint rather than hype.",
    },
  },
  {
    slug: "atelier-noa",
    name: "Atelier Noa",
    category: "concept",
    clientType: "Interior Architecture Concept",
    tagline: "Monograph-style case study layouts for an interior architecture practice.",
    year: "2025",
    timeline: "5 weeks",
    role: ["Brand identity", "Editorial design", "Engineering"],
    deliverables: [
      "Monograph project template",
      "Typographic pairing system",
      "Material specification index",
    ],
    stack: ["Next.js", "MDX", "TypeScript"],
    accent: "#4E3B30",
    palette: [
      { label: "Plaster", hex: "#EFEAE1" },
      { label: "Umber", hex: "#4E3B30" },
      { label: "Ash", hex: "#767068" },
    ],
    caseStudy: {
      problem:
        "Standard masonry portfolio grids flatten a multi-year residential commission and a quick material consultation into identical thumbnails, misrepresenting the studio's depth.",
      research:
        "High-value architectural clients evaluate taste through pacing, spatial restraint, and material specificity — not by scanning twenty thumbnails in ten seconds.",
      solution:
        "A monograph format where each commission unfolds as a single deliberate sequence pairing architectural photography with concise material and joinery annotations.",
      process:
        "We defined content hierarchy first and cut planned interface chrome by roughly a third during wireframing so negative space carried the same calm as the interiors themselves.",
      technicalImplementation:
        "Next.js with MDX-authored monographs allowing per-project editorial rhythm, strictly sized media containers for zero layout shift, and optical serif/sans typography.",
      outcome:
        "Establishes a repeatable digital monograph structure that replaces static PDF portfolios during initial client conversations.",
    },
  },
  {
    slug: "dyfrnse",
    name: "DYFRNSE",
    category: "concept",
    clientType: "Small-Batch Apparel Concept",
    tagline: "Drop-led commerce treating scarcity as factual inventory rather than countdown hype.",
    year: "2026",
    timeline: "6 weeks",
    role: ["Brand identity", "Web design", "Engineering"],
    deliverables: [
      "Drop-first catalog architecture",
      "Real-time edition counter",
      "Headless commerce integration",
    ],
    stack: ["Next.js", "Shopify Hydrogen", "Sanity CMS"],
    accent: "#4E3B30",
    palette: [
      { label: "Chalk", hex: "#F2EDE4" },
      { label: "Dark Bark", hex: "#4E3B30" },
      { label: "Charcoal", hex: "#161412" },
    ],
    caseStudy: {
      problem:
        "Standard e-commerce templates treat a four-unit archival garment the same way as mass-produced permanent stock, obscuring what makes small-batch releases distinctive.",
      research:
        "Many drop-based brands compensate with aggressive countdown clocks and flashing low-stock badges, which signal pressure rather than craft.",
      solution:
        "Edition counts stated plainly alongside garment specs — how many pieces were cut, how many remain — organized by numbered release rather than generic category grids.",
      process:
        "We modeled the production cadence before touching product-card layouts so commerce rules aligned natively with small-batch manufacturing.",
      technicalImplementation:
        "Next.js paired with Shopify Hydrogen for live inventory queries and Sanity CMS so studio editors can assemble numbered drop notes cleanly.",
      outcome:
        "A composed, transparent commerce pattern where scarcity reads as factual provenance instead of artificial urgency.",
    },
  },
  {
    slug: "north-peak-fitness",
    name: "North Peak Fitness",
    category: "concept",
    clientType: "Training Club Concept",
    tagline: "Membership, coach rosters, and class scheduling without cliché urgency tactics.",
    year: "2025",
    timeline: "5 weeks",
    role: ["Brand identity", "Web design", "Engineering"],
    deliverables: [
      "Trainer-first directory",
      "Native schedule interface",
      "Plain membership tier matrix",
    ],
    stack: ["Next.js", "Stripe", "TypeScript"],
    accent: "#6B5142",
    palette: [
      { label: "Bone", hex: "#EFEBE3" },
      { label: "Bronze", hex: "#6B5142" },
      { label: "Iron", hex: "#1D1B18" },
    ],
    caseStudy: {
      problem:
        "Fitness websites routinely over-index on motivational stock imagery and upsell funnels while hiding practical details prospective members actually care about.",
      research:
        "Prospective members mainly want to evaluate coaching credentials, weekly class cadence, and straightforward monthly pricing without calling a sales desk.",
      solution:
        "An architecture centered on coach backgrounds, an uncluttered live weekly schedule, and a plain comparison table for memberships.",
      process:
        "Information architecture was validated around member decision tasks first, trimming marketing copy down to operational facts.",
      technicalImplementation:
        "Next.js with Stripe subscription checkout and a fast, keyboard-accessible weekly schedule component built in-house rather than via slow third-party iframes.",
      outcome:
        "A grounded service blueprint for training clubs built around clarity and coaching credibility.",
    },
  },
  {
    slug: "aurum-residences",
    name: "Aurum Residences",
    category: "concept",
    clientType: "Residential Architecture Concept",
    tagline: "Guided single-property walkthroughs paired with a disciplined portfolio index.",
    year: "2025",
    timeline: "6 weeks",
    role: ["Web design", "Frontend engineering"],
    deliverables: [
      "Room-by-room walkthrough layout",
      "Neighborhood context mapping",
      "Lightweight portfolio filter",
    ],
    stack: ["Next.js", "Mapbox", "TypeScript"],
    accent: "#7C8471",
    palette: [
      { label: "Limestone", hex: "#F2EFE9" },
      { label: "Olive", hex: "#7C8471" },
      { label: "Basalt", hex: "#21211E" },
    ],
    caseStudy: {
      problem:
        "Property platforms treat residences like database rows, prioritizing multi-filter grids while stripping away the architectural flow of visiting a space in person.",
      research:
        "Buyers evaluating bespoke residences look for neighborhood context, natural light orientation, and room-to-room spatial continuity.",
      solution:
        "Each residence opens as a sequenced walkthrough — neighborhood context, architectural plan, room sequence — backed by a secondary quiet index.",
      process:
        "We perfected the individual residence template before designing portfolio filters, keeping focus on the flagship viewing experience.",
      technicalImplementation:
        "Next.js with lightweight Mapbox integration for neighborhood orientation and progressive media loading tuned for mobile.",
      outcome:
        "Elevates residential listings from spreadsheet rows into composed architectural presentations.",
    },
  },
  {
    slug: "alta-coffee-house",
    name: "Alta Coffee House",
    category: "concept",
    clientType: "Hospitality & Retail Concept",
    tagline: "Fast mobile ordering balanced with roast provenance for a neighborhood café.",
    year: "2025",
    timeline: "4 weeks",
    role: ["Brand identity", "Web design"],
    deliverables: [
      "Tap-minimized ordering flow",
      "Origin & roast menu system",
      "Staff-editable CMS schema",
    ],
    stack: ["Next.js", "Sanity CMS"],
    accent: "#8A6B58",
    palette: [
      { label: "Cream", hex: "#F3EDE2" },
      { label: "Roast", hex: "#8A6B58" },
      { label: "Espresso", hex: "#241C17" },
    ],
    caseStudy: {
      problem:
        "Café websites often split into two extremes: slow, over-animated brand pages that block quick ordering, or illegible uploaded PDFs.",
      research:
        "Morning regulars need menu clarity and pickup ordering in seconds; origin stories work best below the primary action once an order is underway.",
      solution:
        "Menu and pickup ordering placed immediately above the fold with minimal tap count, followed by roast provenance and space details further down.",
      process:
        "We measured menu-to-checkout step count as a strict engineering budget before visual polish began.",
      technicalImplementation:
        "Next.js with Sanity CMS giving baristas direct control over seasonal drinks and bean availability.",
      outcome:
        "Proves storytelling and fast utility can coexist cleanly without slowing down everyday regulars.",
    },
  },
  {
    slug: "horizon-legal",
    name: "Horizon Legal",
    category: "concept",
    clientType: "Advisory Practice Concept",
    tagline: "Situation-led navigation and calm typography for a modern law practice.",
    year: "2024",
    timeline: "5 weeks",
    role: ["Web design", "Engineering"],
    deliverables: [
      "Situation-based IA",
      "Low-bandwidth static build",
      "Accessible intake routing",
    ],
    stack: ["Next.js", "TypeScript"],
    accent: "#4E3B30",
    palette: [
      { label: "Archival Bond", hex: "#F4F0E8" },
      { label: "Mahogany", hex: "#4E3B30" },
      { label: "Ink", hex: "#1B1917" },
    ],
    caseStudy: {
      problem:
        "Legal websites commonly lean on stock skyline clichés and dense legalese rather than helping visitors quickly figure out if the firm handles their exact situation.",
      research:
        "People seeking legal counsel are often stressed and scanning on mobile. Clear scope definitions and an unmistakable next step build far more confidence than performative prestige.",
      solution:
        "Practice areas framed around concrete client situations rather than internal legal taxonomy, paired with calm editorial typography and one clear consultation path.",
      process:
        "Content structure was authored around client questions before any visual styling was applied.",
      technicalImplementation:
        "Static-first Next.js build with minimal client JavaScript so pages render instantaneously even over constrained mobile connections.",
      outcome:
        "Demonstrates how clarity, speed, and plain language communicate authority better than visual ornament.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? PROJECTS[index - 1] : undefined,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined,
  };
}
