import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the Velvex Labs website, intellectual property, and client engagement precedence.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Terms"
      title="Terms of Use"
      summary="Plain terms governing use of velvexlabs.in. Client commissions are always governed by a separate written statement of work that supersedes this general site notice."
      effectiveDate="November 26, 2026"
      lastUpdated="November 26, 2026"
      sections={[
        {
          id: "use-of-site",
          heading: "Permitted use of this site",
          body: (
            <p>
              This website is operated by <strong>Velvex Labs</strong> to share
              information about our capabilities, working methodology, selected
              case studies, and contact channels. You may browse, link to, and
              reference pages for legitimate evaluation of our studio. You agree
              not to disrupt site availability, probe non-public endpoints,
              submit automated spam through{" "}
              <code className="font-mono text-caption text-ink">
                /api/contact
              </code>
              , or scrape content at abusive request rates.
            </p>
          ),
        },
        {
          id: "intellectual-property",
          heading: "Intellectual property & study attribution",
          body: (
            <>
              <p>
                All original editorial copy, typography pairings, design tokens,
                code architecture, and essays published on{" "}
                <span className="font-mono text-ink">velvexlabs.in</span> remain
                the intellectual property of Velvex Labs unless explicitly
                credited otherwise.
              </p>
              <p>
                Client names and trademarks shown in client commissions belong to
                their respective owners. Projects labeled{" "}
                <strong>Concept</strong> or <strong>Studio Study</strong> on our{" "}
                <Link href="/work" className="text-walnut link-underline">
                  Work archive
                </Link>{" "}
                are internal architectural explorations created by Velvex Labs
                to demonstrate methodology and do not imply endorsement by
                unrelated third-party organizations.
              </p>
            </>
          ),
        },
        {
          id: "client-engagements",
          heading: "Client engagements & contract precedence",
          body: (
            <p>
              Nothing on this website — including indicative starting prices on
              our{" "}
              <Link href="/pricing" className="text-walnut link-underline">
                Pricing page
              </Link>{" "}
              or typical timelines in our{" "}
              <Link href="/process" className="text-walnut link-underline">
                Working Flow
              </Link>{" "}
              — constitutes a binding offer. All commercial engagements are
              governed exclusively by a mutually signed Statement of Work or
              Master Services Agreement covering deliverables, intellectual
              property assignment, payment milestones, and acceptance criteria.
            </p>
          ),
        },
        {
          id: "disclaimers",
          heading: "Accuracy & availability disclaimer",
          body: (
            <p>
              This site and its published essays are provided on an
              &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis for
              general informational purposes. While we keep scope descriptions,
              availability status, and technical articles accurate and current,
              we make no warranties regarding uninterrupted uptime or suitability
              for a particular unexamined use case.
            </p>
          ),
        },
        {
          id: "liability",
          heading: "Limitation of liability",
          body: (
            <p>
              To the maximum extent permitted by applicable law, Velvex Labs is
              not liable for indirect, incidental, consequential, or lost-profit
              damages arising solely from visiting or relying on general
              informational content on this website. Liability for contracted
              client deliverables is governed solely by the applicable signed
              client agreement.
            </p>
          ),
        },
        {
          id: "third-party-links",
          heading: "External links & modifications",
          body: (
            <p>
              This website contains links to external profiles and services (such
              as social channels). We do not control and are not responsible for
              third-party content or privacy practices. We may update these
              Terms of Use periodically by revising the &ldquo;Last
              updated&rdquo; date above; continued use constitutes acceptance of
              the revised terms.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "Questions & legal notices",
          body: (
            <p>
              Any questions regarding these Terms of Use or our{" "}
              <Link href="/privacy" className="text-walnut link-underline">
                Privacy Policy
              </Link>{" "}
              should be sent to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-walnut link-underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
