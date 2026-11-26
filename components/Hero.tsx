import Link from "next/link";
import { AVAILABILITY_NOTE, CONTACT_EMAIL } from "@/lib/contact";

const STUDIO_LEDGER = [
  { label: "Availability", value: AVAILABILITY_NOTE },
  { label: "Focus", value: "Brand Systems · Web Architecture · Custom Apps" },
  { label: "Model", value: "Senior design & engineering under one roof" },
  { label: "Baseline", value: "Static-first · WCAG AA · Zero JS bloat" },
];

export function Hero() {
  return (
    <section id="intro" className="border-b border-rule">
      <div className="container-editorial py-16 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.75fr)] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow hero-rise">
              Velvex Labs — Design &amp; Engineering Studio
            </p>

            <h1
              className="mt-6 max-w-4xl text-display-xl text-ink hero-rise"
              style={{ animationDelay: "60ms" }}
            >
              Built the <em className="italic font-normal">way we&apos;d want</em> it built for us.
            </h1>

            <p
              className="mt-8 max-w-xl text-body-lg text-ink-muted hero-rise"
              style={{ animationDelay: "120ms" }}
            >
              We design and engineer brand systems, editorial websites, and custom
              web software for teams who notice the difference between decoration
              and structural craft.
            </p>

            <div
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6 hero-rise"
              style={{ animationDelay: "180ms" }}
            >
              <Link href="/contact" className="btn-primary group">
                <span>Start a project</span>
                <span aria-hidden="true" className="transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </Link>
              <Link href="/work" className="btn-outline group">
                <span>Selected work</span>
                <span aria-hidden="true" className="transition-transform duration-200 ease-editorial group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/process"
                className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted link-underline sm:ml-2"
              >
                Working flow
              </Link>
            </div>
          </div>

          <aside
            aria-label="Studio specification"
            className="border border-rule bg-surface/65 p-6 sm:p-8 hero-rise transition-colors duration-200 hover:border-walnut/60"
            style={{ animationDelay: "140ms" }}
          >
            <div className="flex items-center justify-between border-b border-rule pb-4 font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
              <span>Studio Index</span>
              <span className="text-sage">Active</span>
            </div>

            <dl className="divide-y divide-rule">
              {STUDIO_LEDGER.map((item) => (
                <div key={item.label} className="py-4">
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-body text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-rule pt-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-caption uppercase tracking-[0.14em] text-walnut link-underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
