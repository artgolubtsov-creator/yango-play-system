import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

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
  authors: [{ name: "Yango Play" }],
  creator: "Yango Play",
  publisher: "Yango Play",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Per-route opengraph-image / twitter-image files override these.
  openGraph: {
    type: "website",
    siteName: "Yango Play",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8119e9" },
    { media: "(prefers-color-scheme: dark)", color: "#07050d" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID ?? "";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "";
const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN ?? "";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <Script id="env-bootstrap" strategy="beforeInteractive">
          {`window.IS_PROD = location.hostname === "getyangoplay.com" || location.hostname === "www.getyangoplay.com";window.SENTRY_ENV = location.hostname.startsWith("staging") ? "staging" : (window.IS_PROD ? "production" : "development");`}
        </Script>
        {SENTRY_DSN && (
          <>
            <Script
              src={`https://js.sentry-cdn.com/${SENTRY_DSN.split("@")[0].split("//")[1]}.min.js`}
              crossOrigin="anonymous"
              strategy="beforeInteractive"
            />
            <Script
              id="sentry-init"
              strategy="beforeInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.sentryOnLoad = () => { Sentry.init({ environment: window.SENTRY_ENV, tracesSampleRate: 0, beforeSend: (event) => { const ua = navigator.userAgent || ""; if (/FBAN|FBAV|Instagram|TikTok|Twitter|Threads/i.test(ua)) { const frames = event.exception?.values?.[0]?.stacktrace?.frames; const own = frames?.some((f) => f.filename?.includes("getyangoplay")); if (!own) return null; } return event; } }); };`,
              }}
            />
          </>
        )}
        {GTM_ID && (
          <Script
            id="gtm"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `if(window.IS_PROD){(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');}`,
            }}
          />
        )}
        {CLARITY_ID && (
          <Script
            id="clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `if(window.IS_PROD){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");}`,
            }}
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--color-surface-1)] text-[var(--color-fill-1)]">
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
