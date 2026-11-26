export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Development" | "Design" | "Performance";
  date: string;
  readingTime: string;
  content: string[];
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "design-development-one-discipline",
    title: "Why We Don't Separate Design From Development",
    excerpt:
      "Most studios hand a project from a design team to a development team. That handoff is where craft usually goes missing.",
    category: "Development",
    date: "2026-06-02",
    readingTime: "5 min",
    content: [
      "Every agency site says some version of \"we bridge design and development.\" It's become such a standard line that it's stopped meaning anything. So it's worth being specific about what we actually mean when we say we don't separate the two.",
      "On a typical project, a design team makes decisions in a static mockup tool, then hands a file to an engineering team who has to reconstruct those decisions in code. Somewhere in that reconstruction, small things get lost — an interaction timing that felt crisp in a prototype but drags in the browser, a spacing decision that held at 1440px but breaks at 1024px, or a keyboard focus state that was never designed at all.",
      "None of this is anyone's fault, exactly. It's simply what happens when the person deciding how an interface behaves and the person shipping it to production don't share full context.",
      "We avoid it by keeping design and engineering inside the same small group on every project. The person shaping typography and visual hierarchy is close enough to the DOM and CSS engine to know what renders cleanly at 60 frames a second on a mid-range phone — so the right decision gets made the first time.",
      "This isn't a claim that handoffs never work. Plenty of good work gets made that way. It's just a slower, leakier process than doing both under one roof, and the difference shows up in the details hardest to specify in a static file.",
      "It's also why our own site is built the way it is: zero heavy animation runtimes, semantic HTML first, and a lightweight IntersectionObserver running head shaped around real browser primitives rather than fighting them.",
    ],
  },
  {
    slug: "case-against-card-grids",
    title: "The Case Against Card-Grid Portfolios",
    excerpt:
      "The default portfolio format — a grid of equally sized project cards — treats a three-week project and a two-year one identically.",
    category: "Design",
    date: "2026-05-14",
    readingTime: "4 min",
    content: [
      "Open ten design studio portfolios and at least seven of them will use the same format: a grid of project thumbnails, uniform size, click through to a case study. It's become the default not because it's the clearest format, but because it's the easiest one to fill.",
      "The problem is what a uniform grid communicates before a visitor reads a word: every project here is roughly equivalent. That's rarely true. A fourteen-week commerce platform overhaul and a two-week concept exploration are different achievements, and flattening them into identical boxes undersells the deeper work.",
      "There's a second cost that's less obvious: grids reward volume. A portfolio with twenty small thumbnails looks busier than one with four substantial case studies, even when those four represent far deeper engineering and better outcomes.",
      "We structured our own work index as an ordered specification table paired with a live project dossier — where scope, role, stack, and palette read clearly at a glance before you step into the full case study.",
      "This isn't a universal rule against grids — they work well when browsing visual variety is the goal, like photography archives. It's an argument for choosing a layout that matches what you're actually trying to prove.",
    ],
  },
  {
    slug: "what-actually-slows-a-website",
    title: "What Actually Slows Down a Website (It's Rarely What You Think)",
    excerpt:
      "Teams often spend days shaving kilobytes off images while megabytes of unnecessary client JavaScript block the main thread.",
    category: "Performance",
    date: "2026-04-22",
    readingTime: "6 min",
    content: [
      "When a site feels sluggish, the instinct is usually to re-export images and drop a font weight. Both are sensible checks, and neither is usually the real bottleneck on a modern build.",
      "The more common culprit is JavaScript executing before the page can respond — oversized client bundles, scroll-hijacking libraries, and unused UI frameworks shipped across every route. A page can paint visually and still stall for a full second while the browser parses code the visitor never needed.",
      "Third-party scripts compound the problem: analytics tags, chat widgets, and embedded players pulled in independently, each competing for main-thread time and introducing layout shifts when they initialize late.",
      "Layout shift is the quiet credibility killer. Elements jumping mid-read because fonts swapped late or media containers lacked explicit aspect ratios make an expensive brand feel cheap.",
      "The reliable fix is subtraction: render static content on the server, reserve layout geometry upfront, reach for CSS instead of heavy animation libraries whenever possible, and treat every npm package as an ongoing performance tax that has to earn its place.",
      "None of this is glamorous. It's mostly restraint applied consistently — which holds up far better a year after launch than clever caching patches layered over bloated code.",
    ],
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}

export function getAdjacentJournalPosts(slug: string): {
  previous: JournalPost | undefined;
  next: JournalPost | undefined;
} {
  const index = JOURNAL_POSTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? JOURNAL_POSTS[index - 1] : undefined,
    next: index < JOURNAL_POSTS.length - 1 ? JOURNAL_POSTS[index + 1] : undefined,
  };
}
