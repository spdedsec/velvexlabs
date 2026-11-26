import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  JOURNAL_POSTS,
  getAdjacentJournalPosts,
  getJournalPost,
} from "@/lib/journal";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getJournalPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function JournalPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getJournalPost(params.slug);
  if (!post) notFound();

  const { previous, next } = getAdjacentJournalPosts(post.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Velvex Labs",
    },
  };

  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
      >
        <Link href="/journal" className="link-underline">
          Journal
        </Link>
        <span className="mx-2.5" aria-hidden="true">
          /
        </span>
        <span className="text-ink">{post.category}</span>
      </nav>

      <article className="mt-10 grid gap-12 lg:grid-cols-[15rem_minmax(0,42rem)] lg:gap-16">
        <aside className="space-y-4 font-mono text-caption uppercase tracking-wider text-ink-muted lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="text-sage">{post.category}</p>
            <p className="mt-1 text-ink tabular-nums">{formatDate(post.date)}</p>
            <p className="mt-1">{post.readingTime} read</p>
          </div>
          <div className="border-t border-rule pt-4">
            <Link href="/journal" className="link-underline">
              ← All essays
            </Link>
          </div>
        </aside>

        <div>
          <h1 className="text-display-md text-ink">{post.title}</h1>
          <p className="mt-5 text-body-lg text-ink-muted">{post.excerpt}</p>

          <div className="mt-10 space-y-6 border-t border-rule pt-10 text-body-lg leading-[1.78] text-ink/85">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 border border-rule bg-surface/65 p-7 sm:p-8">
            <p className="eyebrow">Work with us</p>
            <p className="mt-2 font-display text-2xl text-ink">
              Want this level of engineering discipline on your next build?
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                <span>Start a project</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/process" className="btn-outline">
                <span>See working flow</span>
              </Link>
            </div>
          </div>

          <nav
            aria-label="Adjacent essays"
            className="mt-12 grid gap-6 border-t border-rule pt-10 sm:grid-cols-2"
          >
            <div>
              {previous && (
                <Link href={`/journal/${previous.slug}`} className="group block">
                  <span className="font-mono text-caption uppercase tracking-wider text-ink-muted">
                    ← Previous essay
                  </span>
                  <span className="mt-1.5 block font-display text-xl text-ink transition-colors group-hover:text-walnut">
                    {previous.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {next && (
                <Link href={`/journal/${next.slug}`} className="group block">
                  <span className="font-mono text-caption uppercase tracking-wider text-ink-muted">
                    Next essay →
                  </span>
                  <span className="mt-1.5 block font-display text-xl text-ink transition-colors group-hover:text-walnut">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>
    </main>
  );
}
