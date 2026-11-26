"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECTS } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = FEATURED_PROJECTS[activeIndex] ?? FEATURED_PROJECTS[0]!;

  return (
    <section id="selected-work" className="border-b border-rule">
      <div className="container-editorial py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 className="mt-4 max-w-3xl text-display-lg text-ink">
              Shipped work &amp; studio studies.
            </h2>
          </div>
          <Link
            href="/work"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink link-underline"
          >
            View full archive ({PROJECTS.length}) →
          </Link>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(21rem,0.75fr)] lg:items-start lg:gap-16">
          <ul className="divide-y divide-rule border-b border-rule">
            {FEATURED_PROJECTS.map((project, index) => {
              const isSelected = index === activeIndex;
              return (
                <li key={project.slug}>
                  <Reveal delayMs={index * 55}>
                    <Link
                      href={`/work/${project.slug}`}
                      onPointerEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className={`row-trace group grid gap-3 py-6 transition-colors duration-200 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 ${
                        isSelected ? "text-ink" : "text-ink/85"
                      }`}
                    >
                      <span className="font-mono text-caption text-ink-muted tabular-nums">
                        0{index + 1}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-display text-2xl text-ink transition-all duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-walnut sm:text-3xl">
                            {project.name}
                          </span>
                          <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-sage">
                            {project.category === "client" ? "Client" : "Study"}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-xl text-body text-ink-muted">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 font-mono text-caption text-ink-muted tabular-nums sm:justify-end">
                        <span>{project.year}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 ease-editorial group-hover:translate-x-1.5 group-hover:text-walnut"
                        >
                          →
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <aside
            aria-label="Selected project dossier"
            className="hidden border border-rule bg-surface/65 p-7 transition-colors duration-200 hover:border-walnut/60 lg:sticky lg:top-28 lg:block"
          >
            <div key={selected.slug} className="dossier-swap">
              <div className="flex items-center justify-between border-b border-rule pb-4 font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
                <span>Dossier / 0{activeIndex + 1}</span>
                <span className="tabular-nums">{selected.timeline}</span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sage">
                  {selected.clientType}
                </p>
                <h3 className="mt-2 font-display text-3xl text-ink">
                  {selected.name}
                </h3>
                <p className="mt-3 text-body text-ink-muted">{selected.tagline}</p>
              </div>

              <div className="mt-6 border-t border-rule pt-5">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                  Deliverables
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink/85">
                  {selected.deliverables.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-walnut">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-rule pt-5">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                  Stack &amp; Palette
                </p>
                <p className="mt-2 font-mono text-caption text-ink">
                  {selected.stack.join(" · ")}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  {selected.palette.map((swatch) => (
                    <div key={swatch.hex} className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 border border-rule transition-transform duration-200 hover:scale-110"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[0.7rem] text-ink-muted">
                        {swatch.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-rule pt-5">
                <Link
                  href={`/work/${selected.slug}`}
                  className="btn-outline group w-full justify-between"
                >
                  <span>Read case study</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
