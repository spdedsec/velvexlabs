"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: `All (${PROJECTS.length})` },
  {
    value: "client",
    label: `Client Work (${PROJECTS.filter((p) => p.category === "client").length})`,
  },
  {
    value: "concept",
    label: `Studio Studies (${PROJECTS.filter((p) => p.category === "concept").length})`,
  },
];

export function WorkIndexContent() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const filteredProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECTS[0]!.slug);
  const selectedProject =
    filteredProjects.find((p) => p.slug === selectedSlug) ??
    filteredProjects[0] ??
    PROJECTS[0]!;

  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">Work Archive</p>
        <h1 className="mt-4 text-display-lg text-ink">
          Client commissions, and focused architectural studies.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
          Client commissions are built for live teams; studio studies explore
          specific interaction, commerce, or information-architecture problems
          and are labeled plainly as concept work.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-10 flex flex-wrap gap-3 border-b border-rule pb-8"
      >
        {FILTERS.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.value)}
              className={`border px-4 py-2 font-mono text-caption uppercase tracking-[0.14em] transition-colors duration-200 active:scale-[0.98] ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule bg-transparent text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] lg:items-start lg:gap-16">
        <ul className="divide-y divide-rule border-b border-rule">
          {filteredProjects.map((project, index) => {
            const isActive = project.slug === selectedProject.slug;
            return (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  onPointerEnter={() => setSelectedSlug(project.slug)}
                  onFocus={() => setSelectedSlug(project.slug)}
                  className={`row-trace group grid gap-3 py-6 transition-colors duration-200 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 ${
                    isActive ? "bg-surface/40 px-3 -mx-3" : ""
                  }`}
                >
                  <span className="font-mono text-caption text-ink-muted tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-display text-2xl text-ink transition-all duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-walnut sm:text-3xl">
                        {project.name}
                      </span>
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-sage">
                        {project.category === "client" ? "Client" : "Concept"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-body text-ink-muted">{project.tagline}</p>
                    <p className="mt-2 font-mono text-[0.72rem] text-ink-muted lg:hidden">
                      {project.role.join(" · ")}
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
              </li>
            );
          })}
        </ul>

        <aside
          aria-label="Project specification preview"
          className="hidden border border-rule bg-surface/65 p-7 transition-colors duration-200 hover:border-walnut/60 lg:sticky lg:top-28 lg:block"
        >
          <div key={selectedProject.slug} className="dossier-swap">
            <div className="flex items-center justify-between border-b border-rule pb-4 font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
              <span>{selectedProject.category === "client" ? "Client Work" : "Studio Study"}</span>
              <span className="tabular-nums">{selectedProject.timeline}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl text-ink">{selectedProject.name}</h2>
            <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sage">
              {selectedProject.clientType}
            </p>
            <p className="mt-3 text-body text-ink-muted">{selectedProject.tagline}</p>

            <div className="mt-6 border-t border-rule pt-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                Scope &amp; Deliverables
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-ink/85">
                {selectedProject.deliverables.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="font-mono text-walnut">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-rule pt-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                Stack
              </p>
              <p className="mt-2 font-mono text-caption text-ink">
                {selectedProject.stack.join(" · ")}
              </p>
            </div>

            <div className="mt-6 border-t border-rule pt-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                Palette Tokens
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {selectedProject.palette.map((swatch) => (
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
                href={`/work/${selectedProject.slug}`}
                className="btn-outline w-full justify-between"
              >
                <span>Open case study</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
