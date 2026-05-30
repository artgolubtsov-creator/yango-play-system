import { shopifyFetch } from "./client";
import { GET_PRODUCT_BY_HANDLE, GET_PRODUCTS } from "./queries";
import { normalizeProduct } from "./normalize";
import type { Product } from "./types";

// 60s — inventory state (availableForSale, quantityAvailable) flips often enough
// in real life that a 1h cache surfaced a real bug on 2026-04-29: EN locale's
// route segment cache held a snapshot from when Purple/Green were available
// while AR's segment had a fresher snapshot showing all sold-out, so the two
// locales presented the SAME product as "in stock" vs "sold out" simultaneously.
// 60s caps the divergence window. For instant invalidation on Shopify inventory
// changes, wire up a Shopify Admin webhook → /api/revalidate?tag=product:<handle>
// (separate task — this is the interim fix).
const PRODUCT_CACHE_REVALIDATE = 60;

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const res = await shopifyFetch<{ product: unknown }>({
    query: GET_PRODUCT_BY_HANDLE,
    variables: { handle },
    next: { revalidate: PRODUCT_CACHE_REVALIDATE, tags: [`product:${handle}`, "products"] }
  });
  return normalizeProduct(res.data?.product as never);
}

/**
 * Fetch a list of products. Pass a Shopify search query (e.g. `tag:UAE` or
 * `title:Premium*`) to scope by tag, vendor, or product type. Empty `query`
 * returns the whole catalogue (capped at `first`).
 */
export async function getProducts(opts: { first?: number; query?: string } = {}): Promise<Product[]> {
  const { first = 50, query } = opts;
  const tag = query ? `products:${query}` : "products";
  const res = await shopifyFetch<{ products: { edges: Array<{ node: unknown }> } }>({
    query: GET_PRODUCTS,
    variables: { first, query: query ?? null },
    next: { revalidate: PRODUCT_CACHE_REVALIDATE, tags: [tag, "products"] }
  });
  const edges = res.data?.products?.edges ?? [];
  return edges
    .map((e) => normalizeProduct(e.node as never))
    .filter((p): p is Product => p !== null);
}
