import type { ReactNode } from "react";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

export function LegalPageLayout({
  eyebrow,
  title,
  summary,
  effectiveDate,
  lastUpdated,
  sections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="border-b border-rule pb-12">
        <div className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-display-lg text-ink">{title}</h1>
          <p className="mt-5 max-w-prose text-body-lg text-ink-muted">{summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-caption text-ink-muted tabular-nums">
            <span>Effective: {effectiveDate}</span>
            <span>Last updated: {lastUpdated}</span>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[17rem_minmax(0,44rem)] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
            Contents
          </p>
          <nav aria-label="Document sections" className="mt-4">
            <ul className="space-y-2.5 border-l border-rule pl-4">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block font-mono text-caption text-ink-muted transition-colors hover:text-walnut"
                  >
                    <span className="mr-2 text-sage tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="divide-y divide-rule border-t border-rule lg:border-t-0">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="py-10 first:pt-0"
            >
              <p className="font-mono text-caption uppercase tracking-[0.14em] text-sage tabular-nums">
                Section {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-body leading-relaxed text-ink/85">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
