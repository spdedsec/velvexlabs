import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="container-editorial flex min-h-[65vh] flex-col justify-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-2xl text-display-lg text-ink">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
        Either the URL moved, or it was never published here. Jump back to the
        overview or inspect one of the sections below.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn-primary">
          <span>Back to home</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/work" className="btn-outline">
          <span>View work</span>
        </Link>
        <Link href="/contact" className="btn-outline">
          <span>Contact</span>
        </Link>
      </div>
    </main>
  );
}
