import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function IndexedSection({
  index,
  label,
  children,
}: {
  index: number;
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-rule py-12 lg:py-16">
      <Reveal className="grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <p className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted tabular-nums">
          <span className="text-sage">{String(index).padStart(2, "0")}</span> — {label}
        </p>
        <div className="max-w-prose text-body-lg text-ink/85">{children}</div>
      </Reveal>
    </section>
  );
}
