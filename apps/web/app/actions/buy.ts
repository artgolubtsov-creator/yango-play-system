"use server";

import { redirect } from "next/navigation";
import { createCheckoutForVariant } from "@/lib/shopify/cart-actions";

/**
 * Create a fresh checkout for a single variant and bounce to Shopify-hosted
 * checkout. No cart persistence — gift-cards are an impulse buy, each click
 * is its own transaction. Picking a different tier mid-session = picks a new
 * checkout, not "Basic + Premium in one bag".
 */
export async function buyVariant(variantId: string) {
  const cart = await createCheckoutForVariant(variantId, 1);
  redirect(cart.checkoutUrl);
}
