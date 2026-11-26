import Link from "next/link";
import { getAdjacentProjects, type Project } from "@/lib/projects";
import { IndexedSection } from "@/components/IndexedSection";

const SECTIONS: { key: keyof Project["caseStudy"]; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "research", label: "Research" },
  { key: "solution", label: "Solution" },
  { key: "process", label: "Process" },
  { key: "technicalImplementation", label: "Engineering" },
  { key: "outcome", label: "Outcome" },
];

export function CaseStudyTemplate({ project }: { project: Project }) {
  const { caseStudy } = project;
  const { previous, next } = getAdjacentProjects(project.slug);
  const inquiryService = project.role[0] ?? "Website design & development";

  return (
    <article className="container-editorial pb-24 pt-12 lg:pt-20">
      <nav aria-label="Breadcrumb" className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
        <Link href="/work" className="link-underline">
          Work
        </Link>
        <span className="mx-2.5" aria-hidden="true">/</span>
        <span className="text-ink">{project.name}</span>
      </nav>

      <header className="mt-8 border-b border-rule pb-12">
        <div className="flex flex-wrap items-center gap-3 font-mono text-caption uppercase tracking-[0.16em]">
          <span className="text-sage">
            {project.category === "client" ? "Client Commission" : "Studio Concept Study"}
          </span>
          <span className="text-ink-muted" aria-hidden="true">·</span>
          <span className="text-ink-muted tabular-nums">{project.year}</span>
          <span className="text-ink-muted" aria-hidden="true">·</span>
          <span className="text-ink-muted">{project.clientType}</span>
        </div>

        <h1 className="mt-4 max-w-4xl text-display-xl text-ink">{project.name}</h1>
        <p className="mt-6 max-w-2xl text-body-lg text-ink-muted">{project.tagline}</p>

        <div className="mt-12 grid gap-8 border border-rule bg-surface/65 p-6 sm:p-8 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.25fr)]">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Role
            </p>
            <ul className="mt-2 space-y-1 text-body text-ink">
              {project.role.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Stack &amp; Timeline
            </p>
            <p className="mt-2 text-body text-ink">{project.stack.join(", ")}</p>
            <p className="mt-2 font-mono text-caption text-walnut tabular-nums">
              Timeline: {project.timeline}
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Palette Tokens
            </p>
            <ul className="mt-2.5 space-y-2">
              {project.palette.map((swatch) => (
                <li key={swatch.hex} className="flex items-center gap-2.5">
                  <span
                    className="h-4 w-4 shrink-0 border border-rule"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-caption text-ink">
                    {swatch.label}
                  </span>
                  <span className="font-mono text-[0.72rem] text-ink-muted">
                    {swatch.hex}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-rule pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Deliverables Shipped
            </p>
            <ul className="mt-2.5 space-y-1.5 text-body text-ink/90">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-walnut">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div className="mt-4">
        {SECTIONS.map((section, i) => (
          <IndexedSection key={section.key} index={i + 1} label={section.label}>
            <p>{caseStudy[section.key]}</p>
          </IndexedSection>
        ))}
      </div>

      <section className="mt-6 border border-rule bg-surface/65 p-8 sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Build something similar</p>
            <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
              Need a comparable system for your team?
            </h2>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(inquiryService)}`}
            className="btn-primary shrink-0"
          >
            <span>Discuss a project</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <nav
        aria-label="Adjacent case studies"
        className="mt-14 grid gap-6 border-t border-rule pt-10 sm:grid-cols-2"
      >
        <div>
          {previous && (
            <Link href={`/work/${previous.slug}`} className="group block">
              <span className="font-mono text-caption uppercase tracking-wider text-ink-muted">
                ← Previous case study
              </span>
              <span className="mt-1.5 block font-display text-2xl text-ink transition-colors group-hover:text-walnut">
                {previous.name}
              </span>
            </Link>
          )}
        </div>
        <div className="sm:text-right">
          {next && (
            <Link href={`/work/${next.slug}`} className="group block">
              <span className="font-mono text-caption uppercase tracking-wider text-ink-muted">
                Next case study →
              </span>
              <span className="mt-1.5 block font-display text-2xl text-ink transition-colors group-hover:text-walnut">
                {next.name}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
