import type { Country, Duration, SkuDescriptor, Tier } from "./events";

/**
 * Parse Shopify SKU strings into the analytics tuple used by GTM events.
 * Convention: `YP-<TIER>-<DURATION>-<COUNTRY>` (e.g. `YP-PREM-12M-AE`).
 *
 *  - `BASIC`     → BASIC
 *  - `PREM`      → PREMIUM
 *  - `CRUNCH`    → CRUNCHYROLL
 *
 * Returns null when the SKU does not match the format — caller decides how to
 * surface that (skip analytics, log, fall back to generic event).
 */
const TIER_MAP: Record<string, Tier> = {
  BASIC: "BASIC",
  PREM: "PREMIUM",
  PREMIUM: "PREMIUM",
  CRUNCH: "CRUNCHYROLL",
  CRUNCHYROLL: "CRUNCHYROLL",
};

const DURATION_MAP: Record<string, Duration> = {
  "1M": "1M",
  "6M": "6M",
  "12M": "12M",
};

const COUNTRY_MAP: Record<string, Country> = {
  AE: "AE",
  EG: "EG",
  QA: "QA",
  KW: "KW",
  OM: "OM",
};

export function parseSku(sku: string | null | undefined): SkuDescriptor | null {
  if (!sku) return null;
  const parts = sku.toUpperCase().split("-");
  if (parts.length !== 4 || parts[0] !== "YP") return null;
  const tier = TIER_MAP[parts[1]];
  const duration = DURATION_MAP[parts[2]];
  const country = COUNTRY_MAP[parts[3]];
  if (!tier || !duration || !country) return null;
  return { tier, duration, country };
}
