import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  AVAILABILITY_NOTE,
  CONTACT_EMAIL,
  FAQ_ITEMS,
  SOCIAL_LINKS,
} from "@/lib/contact";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a branding, web design, or custom engineering project with Velvex Labs.",
};

export default function ContactPage() {
  return (
    <main className="container-editorial pb-28 pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 text-display-lg text-ink">
          Tell us what you&apos;re building.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg text-ink-muted">
          {AVAILABILITY_NOTE} Share the essentials below — we review every brief
          personally and reply within two business days.
        </p>
      </div>

      <div className="mt-14 grid gap-14 border-t border-rule pt-12 lg:grid-cols-[minmax(0,1.2fr)_20rem] lg:gap-16">
        <Suspense
          fallback={
            <div className="h-96 border border-rule bg-surface/40 p-8 font-mono text-caption text-ink-muted">
              Loading form…
            </div>
          }
        >
          <ContactForm />
        </Suspense>

        <aside className="space-y-8 border border-rule bg-surface/65 p-7 lg:self-start">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 block font-mono text-body text-ink link-underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Working Hours &amp; Location
            </p>
            <p className="mt-2 text-body text-ink/90">
              Remote-first studio working asynchronously across time zones, with
              overlapping calls scheduled for kickoff and milestone reviews.
            </p>
          </div>

          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Helpful Before Writing
            </p>
            <ul className="mt-3 space-y-2 font-mono text-caption">
              <li>
                <Link href="/process" className="text-ink link-underline">
                  01 · Review our 9-stage flow →
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-ink link-underline">
                  02 · Check starting ranges →
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-ink link-underline">
                  03 · Browse recent work →
                </Link>
              </li>
            </ul>
          </div>

          <div className="border-t border-rule pt-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
              Elsewhere
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-caption uppercase tracking-wider text-ink-muted">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-walnut"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-24 border-t border-rule pt-14">
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-2 font-display text-display-md text-ink">
              Frequently asked
            </h2>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl text-ink marker:content-none">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="ml-4 shrink-0 font-mono text-ink-muted transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose text-body text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
