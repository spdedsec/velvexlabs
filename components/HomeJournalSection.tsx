import Link from "next/link";
import { JOURNAL_POSTS } from "@/lib/journal";
import { Reveal } from "@/components/Reveal";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function HomeJournalSection() {
  return (
    <section id="journal">
      <div className="container-editorial py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Journal</p>
            <p className="mt-4 font-mono text-caption uppercase leading-relaxed tracking-[0.14em] text-ink-muted">
              Notes on engineering discipline, structure, and web performance.
            </p>
          </div>

          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="text-display-md text-ink">Recent writing</h2>
              <Link
                href="/journal"
                className="font-mono text-caption uppercase tracking-[0.14em] text-ink link-underline"
              >
                All essays →
              </Link>
            </div>

            <ul className="mt-10 divide-y divide-rule border-y border-rule">
              {JOURNAL_POSTS.map((post, idx) => (
                <li key={post.slug}>
                  <Reveal delayMs={idx * 60}>
                    <Link
                      href={`/journal/${post.slug}`}
                      className="row-trace group grid gap-4 py-7 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                    >
                      <span className="font-mono text-caption uppercase tracking-wider text-ink-muted tabular-nums">
                        {post.category} · {formatDate(post.date)}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl text-ink transition-all duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-walnut">
                          {post.title}
                        </h3>
                        <p className="mt-2 max-w-prose text-body text-ink-muted">
                          {post.excerpt}
                        </p>
                      </div>
                      <span className="font-mono text-caption text-ink-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-walnut">
                        {post.readingTime} →
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal>
              <div className="mt-16 border border-rule bg-surface/70 p-8 sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="eyebrow">Next step</p>
                  <h3 className="mt-3 text-display-md text-ink">
                    Have a real product or site worth building properly?
                  </h3>
                  <p className="mt-3 text-body text-ink-muted">
                    Send a short brief with your scope and target window. We
                    reply to every serious inquiry within two business days.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/contact" className="btn-primary">
                    <span>Start a project</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link href="/pricing" className="btn-outline">
                    <span>Review pricing</span>
                  </Link>
                </div>
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
