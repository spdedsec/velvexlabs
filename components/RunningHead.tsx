"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/sections";

export function RunningHead({ sections }: { sections: Section[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sections.findIndex((s) => s.id === entry.target.id);
          if (index !== -1) setActiveIndex(index);
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
    );

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  if (sections.length === 0) return null;

  const clampedIndex = Math.min(Math.max(activeIndex, 0), sections.length - 1);
  const active = sections[clampedIndex] as Section;
  const folio = String(clampedIndex + 1).padStart(2, "0");
  const total = String(sections.length).padStart(2, "0");

  return (
    <aside
      aria-label="Page section index"
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-2.5 2xl:flex"
    >
      <div className="running-head transition-opacity duration-200">
        <span className="block text-ink/80">{active.label}</span>
        <span className="mt-1 block text-ink-muted tabular-nums">
          {folio} / {total}
        </span>
      </div>
      <div className="h-8 w-px bg-rule" aria-hidden="true" />
    </aside>
  );
}
