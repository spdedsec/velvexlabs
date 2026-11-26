import type { Metadata } from "next";
import Link from "next/link";
import { PROCESS_PHASES, WORKING_PRINCIPLES } from "@/lib/process";
import { PROCESS_SECTIONS } from "@/lib/sections";
import { RunningHead } from "@/components/RunningHead";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Working Flow",
  description:
    "How projects move from initial discovery through engineering, QA, launch, and post-launch stewardship at Velvex Labs.",
};

export default function ProcessPage() {
  return (
    <>
      <RunningHead sections={PROCESS_SECTIONS} />
      <main className="container-editorial pb-28 pt-12 lg:pt-20">
        <section id="overview" className="border-b border-rule pb-14">
          <div className="max-w-4xl">
            <p className="eyebrow">Working Flow</p>
            <h1 className="mt-4 text-display-lg text-ink">
              Nine structured stages across four milestone gates.
            </h1>
            <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
              Every project follows an explicit sequence with clear inputs,
              verifiable deliverables, and client sign-off gates before the next
              phase begins — so scope never drifts into guesswork.
            </p>
          </div>

          <nav
            aria-label="Working flow phases"
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_PHASES.map((phase) => (
              <a
                key={phase.id}
                href={`#${phase.id}`}
                className="group border border-rule bg-surface/50 p-5 transition-colors duration-200 hover:border-walnut"
              >
                <div className="flex items-center justify-between font-mono text-caption text-sage tabular-nums">
                  <span>Phase {phase.number}</span>
                  <span aria-hidden="true" className="text-ink-muted group-hover:text-walnut">
                    ↓
                  </span>
                </div>
                <p className="mt-2 font-display text-xl text-ink group-hover:text-walnut transition-colors">
                  {phase.title}
                </p>
                <p className="mt-1 font-mono text-[0.72rem] text-ink-muted">
                  Stages {phase.steps[0]?.number}–
                  {phase.steps[phase.steps.length - 1]?.number}
                </p>
              </a>
            ))}
          </nav>
        </section>

        <div className="divide-y divide-rule">
          {PROCESS_PHASES.map((phase) => (
            <section key={phase.id} id={phase.id} className="py-16 lg:py-24">
              <div className="grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="font-mono text-caption uppercase tracking-[0.16em] text-sage tabular-nums">
                    Phase {phase.number}
                  </p>
                  <h2 className="mt-2 font-display text-display-md text-ink">
                    {phase.title}
                  </h2>
                  <p className="mt-4 text-body text-ink-muted">{phase.objective}</p>
                </div>

                <div className="space-y-8">
                  {phase.steps.map((step, stepIndex) => (
                    <Reveal key={step.number} delayMs={stepIndex * 60}>
                      <article
                        className="border border-rule bg-surface/40 p-6 transition-colors duration-200 hover:border-walnut/60 sm:p-8"
                      >
                      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-caption text-sage tabular-nums">
                            {step.number}
                          </span>
                          <h3 className="font-display text-2xl text-ink sm:text-3xl">
                            {step.title}
                          </h3>
                        </div>
                        <span className="font-mono text-caption uppercase tracking-[0.14em] text-walnut tabular-nums">
                          {step.duration}
                        </span>
                      </div>

                      <p className="mt-5 max-w-prose text-body-lg text-ink/90">
                        {step.summary}
                      </p>

                      <div className="mt-7 grid gap-6 border-t border-rule pt-6 md:grid-cols-3">
                        <div>
                          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                            What happens
                          </p>
                          <ul className="mt-2.5 space-y-2 text-sm text-ink/85">
                            {step.activities.map((activity) => (
                              <li key={activity} className="flex items-baseline gap-2">
                                <span className="font-mono text-walnut">—</span>
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                            Client input
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-ink/85">
                            {step.clientInput}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                            Exit deliverables
                          </p>
                          <ul className="mt-2.5 space-y-2 text-sm text-ink">
                            {step.deliverables.map((artifact) => (
                              <li
                                key={artifact}
                                className="border-l-2 border-sage pl-3 font-mono text-caption"
                              >
                                {artifact}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section id="cadence" className="border-t border-rule pt-16 lg:pt-24">
          <div className="grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
            <div>
              <p className="eyebrow">Collaboration Protocol</p>
              <h2 className="mt-2 font-display text-display-md text-ink">
                How we communicate week to week.
              </h2>
            </div>

            <div>
              <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
                {WORKING_PRINCIPLES.map((item) => (
                  <div key={item.title} className="bg-paper p-6 sm:p-8">
                    <h3 className="font-display text-xl text-ink">{item.title}</h3>
                    <p className="mt-2.5 text-body text-ink-muted">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary">
                  <span>Book a discovery call</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/pricing" className="btn-outline">
                  <span>Review investment tiers</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
