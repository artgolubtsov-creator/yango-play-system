import type { MetadataRoute } from "next";

// staging.getyangoplay.com / preview deploys / localhost — fully blocked
// from search crawlers. Prod (`getyangoplay.com`) gets normal robots rules.
// Detection happens at request-time via the runtime env Next.js evaluates
// per route, so the same image works for every environment.
function isProd(): boolean {
  const host = process.env.NEXT_PUBLIC_SITE_HOST ?? "";
  return host === "getyangoplay.com" || host === "www.getyangoplay.com";
}

const PROD_URL = "https://getyangoplay.com";

export default function robots(): MetadataRoute.Robots {
  if (!isProd()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/actions/", "/_next/"],
      },
    ],
    sitemap: `${PROD_URL}/sitemap.xml`,
    host: PROD_URL,
  };
}
