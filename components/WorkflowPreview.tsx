import Link from "next/link";
import { PROCESS_PHASES } from "@/lib/process";
import { PRICING_GROUPS } from "@/lib/pricing";
import { Reveal } from "@/components/Reveal";

const FEATURED_TIERS = [
  PRICING_GROUPS[0]!.tiers[0]!,
  PRICING_GROUPS[1]!.tiers[1]!,
  PRICING_GROUPS[1]!.tiers[2]!,
  PRICING_GROUPS[1]!.tiers[3]!,
];

export function WorkflowPreview() {
  return (
    <section id="workflow" className="border-b border-rule">
      <div className="container-editorial py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Working Flow</p>
            <p className="mt-4 font-mono text-caption uppercase leading-relaxed tracking-[0.14em] text-ink-muted">
              Nine structured stages across four milestone gates.
            </p>
          </div>

          <div>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-display-md text-ink">
                Predictable execution, without black-box agency delays.
              </h2>
              <Link
                href="/process"
                className="shrink-0 font-mono text-caption uppercase tracking-[0.14em] text-ink link-underline"
              >
                Full 9-stage flow →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 border-t border-rule pt-10 md:grid-cols-2 xl:grid-cols-4">
              {PROCESS_PHASES.map((phase, idx) => (
                <Reveal key={phase.id} delayMs={idx * 60}>
                  <Link
                    href={`/process#${phase.id}`}
                    className="group flex h-full flex-col justify-between border border-rule bg-surface/40 p-6 transition-all duration-200 ease-editorial hover:-translate-y-0.5 hover:border-walnut"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-caption text-sage tabular-nums">
                        <span>Phase {phase.number}</span>
                        <span>{phase.steps.length} stages</span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl text-ink transition-colors group-hover:text-walnut">
                        {phase.title}
                      </h3>
                      <p className="mt-3 text-body text-ink-muted">{phase.objective}</p>
                    </div>

                    <ul className="mt-6 space-y-1 border-t border-rule pt-4 font-mono text-caption text-ink/80">
                      {phase.steps.map((step) => (
                        <li key={step.number} className="tabular-nums">
                          {step.number} — {step.title}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 border-t border-rule pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="eyebrow">Scope &amp; Investment</p>
                  <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                    Clear starting points before we quote.
                  </h3>
                </div>
                <Link
                  href="/pricing"
                  className="font-mono text-caption uppercase tracking-[0.14em] text-ink link-underline"
                >
                  See all tiers &amp; terms →
                </Link>
              </div>

              <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
                {FEATURED_TIERS.map((tier) => (
                  <Link
                    key={tier.slug}
                    href={`/contact?service=${encodeURIComponent(tier.name)}`}
                    className="group flex flex-col justify-between bg-paper p-6 transition-colors duration-200 hover:bg-surface"
                  >
                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-muted">
                        {tier.timeline}
                      </p>
                      <h4 className="mt-2 font-display text-xl text-ink group-hover:text-walnut transition-colors">
                        {tier.name}
                      </h4>
                    </div>
                    <div className="mt-6 flex items-baseline justify-between border-t border-rule pt-4">
                      <span className="font-mono text-caption uppercase tracking-wider text-walnut tabular-nums">
                        From {tier.startingAt}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-caption text-ink-muted group-hover:text-walnut"
                      >
                        ↗
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
