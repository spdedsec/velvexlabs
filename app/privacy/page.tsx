import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Velvex Labs collects, uses, stores, and protects personal information on velvexlabs.in.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      summary="We built this site without advertising trackers, third-party behavioral cookies, or data brokers. Below is a plain-language record of what minimal information is processed when you browse or contact us."
      effectiveDate="November 26, 2026"
      lastUpdated="November 26, 2026"
      sections={[
        {
          id: "scope",
          heading: "Who we are and scope",
          body: (
            <>
              <p>
                This Privacy Policy explains how <strong>Velvex Labs</strong>{" "}
                (&ldquo;Velvex Labs&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal
                information collected through{" "}
                <span className="font-mono text-ink">https://velvexlabs.in</span>{" "}
                and direct project correspondence.
              </p>
              <p>
                Velvex Labs acts as the data controller for inquiry records
                submitted through this website. Questions or privacy requests
                can be sent at any time to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-walnut link-underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </>
          ),
        },
        {
          id: "information-collected",
          heading: "Information we collect",
          body: (
            <>
              <p>We limit collection strictly to what is needed to run the site and answer project inquiries:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Contact &amp; project inquiry details:</strong> When you
                  submit our{" "}
                  <Link href="/contact" className="text-walnut link-underline">
                    contact form
                  </Link>{" "}
                  or email us directly, we collect your name, email address,
                  optional organization name, selected project type, optional
                  budget and timeline estimates, and the project brief you write.
                </li>
                <li>
                  <strong>Standard server infrastructure logs:</strong> Like any
                  hosted web application, our hosting network temporarily
                  processes standard HTTP request metadata (IP address, request
                  path, user-agent header, and timestamp) strictly for security,
                  DDoS protection, and uptime diagnostics.
                </li>
                <li>
                  <strong>Local theme preference:</strong> Choosing Light or
                  Dark mode stores a single functional value (
                  <code className="font-mono text-caption text-ink">
                    velvex-theme
                  </code>
                  ) in your browser&apos;s{" "}
                  <code className="font-mono text-caption text-ink">
                    localStorage
                  </code>
                  . This value stays on your device and is never transmitted to
                  our servers.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "cookies-tracking",
          heading: "Cookies & zero third-party tracking",
          body: (
            <>
              <p>
                <strong>
                  This website does not set advertising cookies, cross-site
                  tracking pixels, or third-party behavioral analytics scripts.
                </strong>{" "}
                We do not build visitor profiles, sell attention data, or embed
                social-media tracking beacons.
              </p>
              <p>
                Because we do not use non-essential tracking cookies, you are
                not met with manipulative consent banners. Our form spam
                protection uses an invisible honeypot check rather than invasive
                CAPTCHA challenges or third-party fingerprinting.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use",
          heading: "How we use information & legal bases",
          body: (
            <>
              <p>We process personal information solely for the following purposes:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Responding to inquiries (pre-contractual steps &amp; legitimate interest):</strong>{" "}
                  Evaluating your brief, preparing fixed-fee scope proposals,
                  and communicating about potential commissions.
                </li>
                <li>
                  <strong>Delivering client work (contractual necessity):</strong>{" "}
                  Managing project milestones, staging reviews, billing, and
                  repository handoff under a signed client agreement.
                </li>
                <li>
                  <strong>Security &amp; abuse prevention (legitimate interest):</strong>{" "}
                  Filtering automated form spam and protecting site availability.
                </li>
              </ul>
              <p>
                We never sell, rent, or trade your personal information to third
                parties, and we do not enroll inquiry contacts in unsolicited
                marketing newsletters.
              </p>
            </>
          ),
        },
        {
          id: "subprocessors",
          heading: "Service providers & subprocessors",
          body: (
            <>
              <p>
                We rely on a minimal set of vetted infrastructure providers to
                deliver emails and serve this website:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Transactional email delivery (Resend):</strong> Form
                  submissions from{" "}
                  <code className="font-mono text-caption text-ink">
                    /api/contact
                  </code>{" "}
                  are transmitted securely via Resend to deliver your project
                  brief to our studio inbox.
                </li>
                <li>
                  <strong>Application hosting &amp; edge delivery:</strong>{" "}
                  Serves static assets, pages, and API routes over TLS-encrypted
                  connections.
                </li>
              </ul>
              <p>
                Each provider processes data strictly under our instructions to
                perform its technical function and is prohibited from using your
                data for independent advertising or profiling.
              </p>
            </>
          ),
        },
        {
          id: "retention",
          heading: "Data retention",
          body: (
            <>
              <p>
                We keep inquiry correspondence only for as long as it remains
                useful for its purpose:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Prospective inquiries that do not become projects:</strong>{" "}
                  Retained for up to 24 months to preserve context if you revisit
                  a project later, or deleted sooner upon request.
                </li>
                <li>
                  <strong>Active &amp; past client records:</strong> Project
                  agreements, invoices, and delivery records are retained for
                  the duration of the engagement and as required by applicable
                  accounting, tax, and legal obligations.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "security",
          heading: "Security & international transfers",
          body: (
            <>
              <p>
                All traffic to and from{" "}
                <span className="font-mono text-ink">velvexlabs.in</span> is
                encrypted in transit using HTTPS/TLS. Form inputs are validated
                server-side for length and structure, and access to studio
                inboxes is restricted with multi-factor authentication.
              </p>
              <p>
                Because we work remotely with clients and cloud infrastructure
                across regions, inquiry data may be processed in jurisdictions
                outside your own, subject to standard contractual and technical
                safeguards.
              </p>
            </>
          ),
        },
        {
          id: "your-rights",
          heading: "Your privacy rights",
          body: (
            <>
              <p>
                Regardless of where you reside — including under the EU/UK GDPR,
                California CCPA/CPRA, or India&apos;s Digital Personal Data
                Protection (DPDP) Act — we honor requests to:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Access a copy of the personal data we hold about you.</li>
                <li>Correct inaccurate or outdated contact details.</li>
                <li>Request deletion of your inquiry history and records.</li>
                <li>Object to or restrict specific processing, or withdraw consent.</li>
              </ul>
              <p>
                Send any request to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-walnut link-underline"
                >
                  {CONTACT_EMAIL}
                </a>
                . We verify ownership of the request and respond within 30 days.
              </p>
            </>
          ),
        },
        {
          id: "updates",
          heading: "Children & policy updates",
          body: (
            <p>
              Our services are intended for business and professional teams and
              are not directed at individuals under 16. If we update this policy
              as our tooling evolves, we will revise the &ldquo;Last
              updated&rdquo; date above so changes remain clear and verifiable.
            </p>
          ),
        },
      ]}
    />
  );
}
