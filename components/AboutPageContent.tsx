import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const PRINCIPLES = [
  {
    index: "01",
    title: "Quality over volume",
    description:
      "We take fewer commissions than our schedule could theoretically hold, because unhurried attention is the primary thing you hire a studio for.",
  },
  {
    index: "02",
    title: "Design and engineering, together",
    description:
      "The person deciding how typography scales and how states transition is also accountable for how cleanly the code ships.",
  },
  {
    index: "03",
    title: "Restraint is harder than addition",
    description:
      "Removing unnecessary chrome, bloated dependencies, and decorative noise takes more deliberate work than stacking another section onto a page.",
  },
];

const ENGINEERING_STANDARDS = [
  {
    metric: "Server-first",
    label: "Rendering model",
    note: "Static generation and Server Components by default; client JavaScript reserved strictly for real interactive state.",
  },
  {
    metric: "WCAG AA",
    label: "Contrast & keyboard",
    note: "Every foreground/background pair verified above 4.5:1 across both paper light mode and charcoal dark mode.",
  },
  {
    metric: "Zero bloat",
    label: "Dependency discipline",
    note: "No scroll hijacking, no unused component libraries, no full-screen loading curtains masking slow bundles.",
  },
  {
    metric: "100% yours",
    label: "Code & asset ownership",
    note: "Clean Git repositories, documented environment config, and full domain control transferred on completion.",
  },
];

export function AboutPageContent() {
  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">About</p>
        <h1 className="mt-4 text-display-lg text-ink">
          A studio deliberately small enough to obsess over every detail.
        </h1>
      </div>

      <div className="mt-16 grid gap-12 border-t border-rule pt-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <p className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
          The short version
        </p>
        <div className="max-w-prose space-y-5 text-body-lg text-ink/85">
          <p>
            Velvex Labs is an independent studio built around a simple premise:
            past a certain team size, headcount and craft pull in opposite
            directions. More layers mean more handoffs, and handoffs are where
            decisions quietly dilute.
          </p>
          <p>
            We work across brand identity, interface design, and production
            engineering as one unified discipline. A layout choice is also a
            loading budget; a typographic scale is also an accessibility
            decision.
          </p>
          <p>
            Staying small lets senior practitioners stay hands-on from the first
            architecture call through production cutover.
          </p>
        </div>
      </div>

      <section className="mt-20 border-t border-rule pt-12">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
            Engineering baseline
          </p>
          <div>
            <h2 className="text-display-md text-ink">
              What every build ships with by default.
            </h2>
            <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
              {ENGINEERING_STANDARDS.map((item, idx) => (
                <Reveal key={item.label} delayMs={idx * 55} className="bg-paper p-6 sm:p-8">
                  <p className="font-mono text-caption uppercase tracking-[0.16em] text-sage">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-3xl text-ink">
                    {item.metric}
                  </p>
                  <p className="mt-3 text-body text-ink-muted">{item.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-rule pt-12">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
            What we believe
          </h2>
          <ul className="divide-y divide-rule border-y border-rule">
            {PRINCIPLES.map((principle) => (
              <li
                key={principle.title}
                className="grid gap-3 py-8 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6"
              >
                <span className="font-mono text-caption text-sage tabular-nums">
                  {principle.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-body text-ink-muted">
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-14 flex flex-wrap items-center gap-4">
        <Link href="/process" className="btn-primary">
          <span>See our working flow</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/contact" className="btn-outline">
          <span>Get in touch</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
