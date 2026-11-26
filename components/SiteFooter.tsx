import Link from "next/link";
import { AVAILABILITY_NOTE, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/contact";

const STUDIO_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Working Flow" },
  { href: "/pricing", label: "Pricing" },
];

const PRACTICE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/contact?service=Website%20design", label: "Start a project" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-surface/40">
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.8fr))]">
          <div>
            <Link href="/" className="font-display text-2xl text-ink hover:text-walnut transition-colors">
              Velvex Labs
            </Link>
            <p className="mt-3 max-w-sm text-body text-ink-muted">
              Independent design and engineering studio building brand systems,
              editorial sites, and custom web software.
            </p>
            <p className="mt-4 font-mono text-caption text-sage">
              {AVAILABILITY_NOTE}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block font-mono text-caption uppercase tracking-wider text-ink link-underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <nav aria-label="Studio">
            <p className="font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
              Studio
            </p>
            <ul className="mt-4 space-y-2.5">
              {STUDIO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-ink/80 transition-colors duration-200 hover:text-walnut"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Practice">
            <p className="font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
              Practice
            </p>
            <ul className="mt-4 space-y-2.5">
              {PRACTICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-ink/80 transition-colors duration-200 hover:text-walnut"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-8">
            <nav aria-label="Legal">
              <p className="font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
                Legal
              </p>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body text-ink/80 transition-colors duration-200 hover:text-walnut"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Social">
              <p className="font-mono text-caption uppercase tracking-[0.16em] text-ink-muted">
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
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-rule pt-8 font-mono text-caption text-ink-muted sm:flex-row sm:items-center">
          <p>© {year} Velvex Labs. All rights reserved.</p>
          <p>Zero tracking cookies · Static-first architecture · WCAG AA verified</p>
        </div>
      </div>
    </footer>
  );
}
