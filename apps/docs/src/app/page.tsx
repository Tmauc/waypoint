import type { Metadata } from "next";
import { LandingPage } from "../components/LandingPage";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://waypointjs.dev";
const OG_TITLE = "Waypoint — Multi-step journey navigation for React & Next.js";
const OG_DESCRIPTION =
  "Declarative journey trees, smart history management, and progress tracking for React & Next.js. Schema-driven, type-safe, zero boilerplate.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Waypoint",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description: OG_DESCRIPTION,
  url: SITE_URL,
  license: "https://opensource.org/licenses/MIT",
  author: {
    "@type": "Person",
    name: "tmauc",
    url: "https://github.com/tmauc",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export const metadata: Metadata = {
  title: OG_TITLE,
  description: OG_DESCRIPTION,
  keywords:
    "waypoint, react, nextjs, multi-step, journey, wizard, form, navigation, schema, typescript",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 },
    siteName: "Waypoint",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: `${SITE_URL}/og-image.png`,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
