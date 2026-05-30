/**
 * GTM event taxonomy for Yango Play gift cards.
 * Source of truth: docs/SPARKCREATIVE-2676 – Tracking Codes.
 *
 * Events flow: dataLayer.push → GTM container GTM-TMHTGZ5F → tags
 * (Yandex Metrica, Google Analytics, Meta/TikTok/Google Ads pixels via Aleph agency).
 *
 * Naming: <PREFIX>_<TIER>_<DURATION>_<COUNTRY>
 */

export type Tier = "BASIC" | "PREMIUM" | "CRUNCHYROLL";
export type Duration = "1M" | "6M" | "12M";
export type Country = "AE" | "EG" | "QA" | "KW" | "OM";

export type SkuDescriptor = {
  tier: Tier;
  duration: Duration;
  country: Country;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    IS_PROD?: boolean;
  }
}

function push(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}

function eventName(prefix: string, sku: SkuDescriptor): string {
  return `${prefix}_${sku.tier}_${sku.duration}_${sku.country}`;
}

export function trackCardClick(sku: SkuDescriptor): void {
  push({ event: eventName("CLICK_CARD", sku), tier: sku.tier, duration: sku.duration, country: sku.country });
}

export function trackButtonClick(label: string): void {
  push({ event: "CLICK_BUTTON", label });
}

/** Fires on the Thank-you redirect page after Shopify checkout completes
 *  and DPL fulfils the code. Bind to /success route once Shopify is wired. */
export function trackPurchaseComplete(sku: SkuDescriptor, orderId: string): void {
  push({
    event: eventName("PURCHASE_COMP", sku),
    tier: sku.tier,
    duration: sku.duration,
    country: sku.country,
    orderId,
  });
}
