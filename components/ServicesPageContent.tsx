import Link from "next/link";
import { SERVICE_GROUPS } from "@/lib/services";
import { Reveal } from "@/components/Reveal";

export function ServicesPageContent() {
  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">Services</p>
        <h1 className="mt-4 text-display-lg text-ink">
          What we build, and where our scope stays sharp.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
          We focus on brand systems, bespoke websites, commerce, and custom web
          applications — plus the performance and stewardship work that keeps
          them reliable in production.
        </p>

        <nav
          aria-label="Service categories"
          className="mt-8 flex flex-wrap gap-3"
        >
          {SERVICE_GROUPS.map((group, idx) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="border border-rule px-3.5 py-2 font-mono text-caption uppercase tracking-[0.12em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              0{idx + 1} · {group.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-14">
        {SERVICE_GROUPS.map((group, groupIndex) => (
          <section
            key={group.id}
            id={group.id}
            className="border-t border-rule py-14 lg:py-20"
          >
            <div className="grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-caption uppercase tracking-[0.16em] text-sage tabular-nums">
                  0{groupIndex + 1}
                </p>
                <h2 className="mt-2 font-display text-display-md text-ink">
                  {group.title}
                </h2>
                <p className="mt-3 text-body text-ink-muted">{group.subtitle}</p>
              </div>

              <ul className="divide-y divide-rule border-y border-rule">
                {group.services.map((service, idx) => (
                  <li key={service.name} className="py-8">
                    <Reveal delayMs={idx * 45}>
                      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_14rem]">
                      <div>
                        <h3 className="font-display text-2xl text-ink">
                          {service.name}
                        </h3>
                        <p className="mt-2 max-w-prose text-body text-ink-muted">
                          {service.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-caption text-ink/80">
                          {service.deliverables.map((item) => (
                            <li key={item}>— {item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between gap-4 border-t border-rule pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                        <div className="space-y-1">
                          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-muted">
                            Timeline: <span className="text-ink">{service.timeline}</span>
                          </p>
                          <p className="font-mono text-caption text-walnut">
                            {service.pricingReference}
                          </p>
                        </div>

                        <Link
                          href={`/contact?service=${encodeURIComponent(service.name)}`}
                          className="inline-flex items-center justify-between border border-ink px-4 py-2 font-mono text-caption uppercase tracking-[0.14em] text-ink transition-all duration-200 hover:bg-ink hover:text-paper active:scale-[0.985]"
                        >
                          <span>Inquire</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-4 border border-rule bg-surface/65 p-8 sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Scope &amp; Investment</p>
            <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
              Want to see concrete starting figures?
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/pricing" className="btn-outline">
              <span>View pricing</span>
            </Link>
            <Link href="/contact" className="btn-primary">
              <span>Start a project</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
