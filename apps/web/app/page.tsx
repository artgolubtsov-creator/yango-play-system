import type { Metadata } from "next";
import { getProducts } from "@/lib/shopify/products";
import { buyVariant } from "./actions/buy";
import { V3ClientShell } from "./v3/V3ClientShell";
import { V3FAQ } from "./v3/_components/V3FAQ";
import { V3FinalCTA } from "./v3/_components/V3FinalCTA";
import { V3Footer } from "./v3/_components/V3Footer";
import { V3Header } from "./v3/_components/V3Header";
import { V3Hero } from "./v3/_components/V3Hero";
import { V3HeroCarousel } from "./v3/_components/V3HeroCarousel";
import { V3HowItWorks } from "./v3/_components/V3HowItWorks";
import { V3KillerUSP } from "./v3/_components/V3KillerUSP";
import { V3Paywall } from "./v3/_components/V3Paywall";
import { V3Reviews } from "./v3/_components/V3Reviews";
import { V3TopTitles } from "./v3/_components/V3TopTitles";
import "./v3/v3.css";

// Render at request time — Shopify tokens are runtime-only on the droplet.
export const dynamic = "force-dynamic";

const SITE_URL = "https://getyangoplay.com";
const TITLE = "Yango Play — Movies, series, anime & music";
const DESCRIPTION =
  "One pass for movies, series, anime and music across MENA. Pay once, get instant access — no saved card, no auto-renewal.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Yango Play",
  },
  description: DESCRIPTION,
  applicationName: "Yango Play",
  keywords: [
    "Yango Play",
    "streaming",
    "movies",
    "series",
    "anime",
    "music",
    "MENA",
    "UAE",
    "Egypt",
    "Saudi Arabia",
    "Crunchyroll",
    "subscription",
    "gift card",
  ],
  authors: [{ name: "Yango Play" }],
  creator: "Yango Play",
  publisher: "Yango Play",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-AE": SITE_URL,
      "ar-AE": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Yango Play",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_AE",
    alternateLocale: ["ar_AE"],
    // opengraph-image.jpg in app/ is auto-attached by Next.js.
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    // twitter-image.jpg in app/ is auto-attached by Next.js.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "entertainment",
};

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Yango Play",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  sameAs: [
    "https://play.yango.com",
    "https://www.facebook.com/yangoplay",
    "https://www.instagram.com/yangoplay",
    "https://www.tiktok.com/@yangoplay",
  ],
};

const PRODUCT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Yango Play",
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    name: "Yango Play",
    url: SITE_URL,
  },
  serviceType: "Streaming subscription",
  areaServed: ["AE", "EG", "SA", "QA", "KW", "OM"],
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "AED",
    lowPrice: "25",
    highPrice: "999",
    offerCount: "9",
  },
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Yango Play",
  url: SITE_URL,
  inLanguage: ["en", "ar"],
};

export default async function Home() {
  const products = await getProducts({ query: "tag:UAE", first: 30 });

  return (
    <V3ClientShell>
      {/* Structured data — three discrete blocks (Organization, Service,
          WebSite) for richer Google understanding. JSON.stringify is safe
          here because the data is static and trusted. */}
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static trusted JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static trusted JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSONLD) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static trusted JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSONLD) }}
      />

      <V3Header />
      <main style={{ marginTop: -68 }}>
        <V3Hero />
        <V3HeroCarousel />
        <V3Paywall products={products} onBuy={buyVariant} />
        <V3KillerUSP />
        <V3HowItWorks />
        <V3TopTitles />
        <V3Reviews />
        <V3FAQ />
        <V3FinalCTA />
      </main>
      <V3Footer />
    </V3ClientShell>
  );
}
