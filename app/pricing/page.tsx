import type { Metadata } from "next";
import Link from "next/link";
import { PRICING_GROUPS, PRICING_STANDARDS } from "@/lib/pricing";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent starting investment ranges, typical timelines, and milestone terms at Velvex Labs.",
};

export default function PricingPage() {
  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">Pricing</p>
        <h1 className="mt-4 text-display-lg text-ink">
          A real starting point, not a guessing game.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
          These are honest starting ranges for each scope category. After a
          brief discovery call, we issue a fixed-fee written proposal tied to
          exact deliverables — never open-ended hourly padding.
        </p>
      </div>

      <div className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-3">
        {PRICING_STANDARDS.map((item) => (
          <div key={item.label} className="bg-surface/65 p-6">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-sage">
              {item.label}
            </p>
            <p className="mt-2 text-body text-ink/90">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        {PRICING_GROUPS.map((group) => (
          <section key={group.title} className="border-t border-rule py-14">
            <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
              <h2 className="font-display text-display-md text-ink lg:sticky lg:top-28 lg:self-start">
                {group.title}
              </h2>

              <div className="divide-y divide-rule border-y border-rule">
                {group.tiers.map((tier, idx) => (
                  <Reveal key={tier.slug} delayMs={idx * 45}>
                    <div
                      className="grid gap-6 py-8 md:grid-cols-[minmax(0,1fr)_15rem]"
                    >
                    <div>
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h3 className="font-display text-2xl text-ink">
                          {tier.name}
                        </h3>
                        <span className="font-mono text-caption text-ink-muted tabular-nums">
                          · {tier.timeline}
                        </span>
                      </div>
                      <p className="mt-2 max-w-prose text-body text-ink-muted">
                        {tier.description}
                      </p>
                      <p className="mt-2 text-sm text-ink/80">
                        <span className="font-mono text-[0.72rem] uppercase tracking-wider text-sage">
                          Best for:{" "}
                        </span>
                        {tier.idealFor}
                      </p>
                      <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                        {tier.includes.map((item) => (
                          <li
                            key={item}
                            className="font-mono text-caption text-ink/80"
                          >
                            — {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-row items-center justify-between gap-4 border-t border-rule pt-4 md:flex-col md:items-end md:justify-between md:border-l md:border-t-0 md:pl-6 md:pt-0">
                      <div className="md:text-right">
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-walnut">
                          Starting at
                        </p>
                        <p className="mt-1 font-display text-3xl text-ink tabular-nums">
                          {tier.startingAt}
                        </p>
                      </div>

                      <Link
                        href={`/contact?service=${encodeURIComponent(tier.name)}`}
                        className="btn-outline"
                      >
                        <span>Enquire</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-6 border border-rule bg-surface/65 p-8">
        <div>
          <p className="font-display text-2xl text-ink">
            Need a custom combination across identity and product engineering?
          </p>
          <p className="mt-1 text-body text-ink-muted">
            Tell us what you are building and we will scope a unified milestone plan.
          </p>
        </div>
        <Link href="/contact" className="btn-primary shrink-0">
          <span>Request a fixed quote</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
