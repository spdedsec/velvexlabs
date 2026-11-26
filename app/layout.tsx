import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RouteTransition } from "@/components/RouteTransition";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/contact";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velvexlabs.in"),
  title: {
    default: "Velvex Labs — Design and engineering, one discipline",
    template: "%s — Velvex Labs",
  },
  description:
    "Velvex Labs designs and builds digital products, brand systems, and custom web applications for teams who value structural craft over decoration.",
  openGraph: {
    type: "website",
    siteName: "Velvex Labs",
    title: "Velvex Labs — Design and engineering, one discipline",
    description:
      "Velvex Labs designs and builds digital products, brand systems, and custom web applications for teams who value structural craft over decoration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvex Labs",
    description:
      "Velvex Labs designs and builds digital products, brand systems, and custom web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Velvex Labs",
  url: "https://velvexlabs.in",
  email: CONTACT_EMAIL,
  sameAs: SOCIAL_LINKS.map((item) => item.href),
  description:
    "An independent design and engineering studio treating brand identity, web design, and software architecture as one discipline.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('velvex-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-caption focus:uppercase focus:tracking-wider focus:text-ink"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <div id="main-content" className="flex-1 pt-20">
          <RouteTransition>{children}</RouteTransition>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
