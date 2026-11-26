"use client";

import Link from "next/link";
import { useState } from "react";
import { JOURNAL_POSTS, type JournalPost } from "@/lib/journal";

type CategoryFilter = "All" | JournalPost["category"];

const CATEGORIES: CategoryFilter[] = ["All", "Development", "Design", "Performance"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function JournalIndexContent() {
  const [category, setCategory] = useState<CategoryFilter>("All");

  const posts =
    category === "All"
      ? JOURNAL_POSTS
      : JOURNAL_POSTS.filter((post) => post.category === category);

  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">Journal</p>
        <h1 className="mt-4 text-display-lg text-ink">
          Field notes on craft, architecture, and speed.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
          Specific essays written from real engineering and design decisions —
          not content-calendar filler.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter journal essays by topic"
        className="mt-10 flex flex-wrap gap-3 border-b border-rule pb-8"
      >
        {CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={`border px-4 py-2 font-mono text-caption uppercase tracking-[0.14em] transition-colors duration-200 active:scale-[0.98] ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-rule border-b border-rule">
        {posts.map((post, idx) => (
          <li key={post.slug}>
            <Link
              href={`/journal/${post.slug}`}
              className="row-trace group grid gap-5 py-10 lg:grid-cols-[15rem_minmax(0,1fr)_auto] lg:items-baseline lg:gap-12"
            >
              <div className="space-y-1 font-mono text-caption uppercase tracking-wider text-ink-muted tabular-nums">
                <p className="text-sage">
                  {String(idx + 1).padStart(2, "0")} · {post.category}
                </p>
                <p>{formatDate(post.date)}</p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-ink transition-all duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-walnut sm:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-prose text-body text-ink-muted">
                  {post.excerpt}
                </p>
              </div>

              <span className="font-mono text-caption uppercase tracking-wider text-ink-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-walnut">
                {post.readingTime} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
