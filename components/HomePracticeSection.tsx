import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const PILLARS = [
  {
    index: "01",
    title: "Design is a technical decision",
    detail:
      "Typography, layout spacing, and state transitions are shaped alongside DOM structure and rendering budgets — never handed over a wall as static mockups.",
  },
  {
    index: "02",
    title: "Speed is part of the aesthetic",
    detail:
      "A site that stalls on hydration or hijacks native scroll feels brittle regardless of how refined its palette looks. We ship lean, server-first code by default.",
  },
  {
    index: "03",
    title: "Clarity over decorative noise",
    detail:
      "Every page exists to answer a real question — what we build, how we work, what it costs, and how your data is handled — without filler sections.",
  },
];

export function HomePracticeSection() {
  return (
    <section id="discipline" className="border-b border-rule">
      <div className="container-editorial py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">The discipline</p>
            <p className="mt-4 font-mono text-caption uppercase leading-relaxed tracking-[0.14em] text-ink-muted">
              One team from first brief to production deployment.
            </p>
          </div>

          <div>
            <Reveal>
              <h2 className="max-w-3xl text-display-lg text-ink">
                We don&apos;t separate <em className="italic font-normal">design</em> from{" "}
                <em className="italic font-normal">engineering</em>.
              </h2>

              <p className="mt-6 max-w-prose text-body-lg text-ink-muted">
                Most quality leaks out of digital products in the handoff between
                the people who draw an interface and the people expected to make it
                work in a browser. Keeping both in one small practice keeps the
                work coherent and fast.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 border-t border-rule pt-10 md:grid-cols-3">
              {PILLARS.map((pillar, i) => (
                <Reveal key={pillar.index} delayMs={i * 70} className="space-y-3">
                  <span className="font-mono text-caption text-sage tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-xl text-ink">{pillar.title}</h3>
                  <p className="text-body text-ink-muted">{pillar.detail}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="font-mono text-caption uppercase tracking-[0.14em] text-ink link-underline"
              >
                About the studio →
              </Link>
              <Link
                href="/services"
                className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted link-underline"
              >
                Explore all services →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
