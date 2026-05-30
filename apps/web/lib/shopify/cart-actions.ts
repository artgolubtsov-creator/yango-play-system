"use server";

import { cookies } from "next/headers";
import { shopifyFetch } from "./client";
import {
  CART_CREATE,
  CART_LINES_ADD,
  CART_LINES_UPDATE,
  CART_LINES_REMOVE,
  CART_DISCOUNT_CODES_UPDATE,
  GET_CART
} from "./queries";
import { normalizeCart } from "./normalize";
import type { Cart } from "./types";

const CART_COOKIE = "yangoplay_cart_id";
const CART_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function readCartId(): Promise<string | null> {
  const store = await cookies();
  return store.get(CART_COOKIE)?.value ?? null;
}

async function writeCartId(id: string): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: CART_COOKIE_MAX_AGE
  });
}

/**
 * Create a fresh single-line cart for one variant and return the
 * Shopify-hosted checkoutUrl. Used by the gift-card buy flow where
 * each click = its own purchase (no cart accumulation, no cookie state).
 * If the buy flow ever grows multi-item carts, switch the caller to
 * getOrCreateCart + addCartLines below.
 */
export async function createCheckoutForVariant(
  merchandiseId: string,
  quantity = 1
): Promise<Cart> {
  const res = await shopifyFetch<{ cartCreate: { cart: unknown; userErrors: Array<{ message: string }> } }>({
    query: CART_CREATE,
    variables: { lines: [{ merchandiseId, quantity }] }
  });
  const created = res.data?.cartCreate;
  if (!created || (created.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartCreate failed: ${JSON.stringify(created?.userErrors)}`);
  }
  const cart = normalizeCart(created.cart as never);
  if (!cart) throw new Error("cartCreate returned no cart");
  return cart;
}

export async function getOrCreateCart(): Promise<Cart> {
  const existingId = await readCartId();
  if (existingId) {
    const res = await shopifyFetch<{ cart: unknown }>({
      query: GET_CART,
      variables: { id: existingId },
      cache: "no-store"
    });
    const cart = normalizeCart(res.data?.cart as never);
    if (cart) return cart;
    // Cart expired or invalid — fall through to create new
  }

  const res = await shopifyFetch<{ cartCreate: { cart: unknown; userErrors: Array<{ message: string }> } }>({
    query: CART_CREATE,
    variables: { lines: [] }
  });
  const created = res.data?.cartCreate;
  if (!created || (created.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartCreate failed: ${JSON.stringify(created?.userErrors)}`);
  }
  const cart = normalizeCart(created.cart as never);
  if (!cart) throw new Error("cartCreate returned no cart");
  await writeCartId(cart.id);
  return cart;
}

export async function addCartLines(lines: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart> {
  const cart = await getOrCreateCart();
  const res = await shopifyFetch<{ cartLinesAdd: { cart: unknown; userErrors: Array<{ message: string }> } }>({
    query: CART_LINES_ADD,
    variables: { cartId: cart.id, lines }
  });
  const updated = res.data?.cartLinesAdd;
  if (!updated || (updated.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartLinesAdd failed: ${JSON.stringify(updated?.userErrors)}`);
  }
  const next = normalizeCart(updated.cart as never);
  if (!next) throw new Error("cartLinesAdd returned no cart");
  return next;
}

export async function updateCartLines(
  lines: Array<{ id: string; quantity?: number; merchandiseId?: string }>
): Promise<Cart> {
  const cart = await getOrCreateCart();
  const res = await shopifyFetch<{ cartLinesUpdate: { cart: unknown; userErrors: Array<{ message: string }> } }>({
    query: CART_LINES_UPDATE,
    variables: { cartId: cart.id, lines }
  });
  const updated = res.data?.cartLinesUpdate;
  if (!updated || (updated.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartLinesUpdate failed: ${JSON.stringify(updated?.userErrors)}`);
  }
  return normalizeCart(updated.cart as never)!;
}

export async function removeCartLines(lineIds: string[]): Promise<Cart> {
  const cart = await getOrCreateCart();
  const res = await shopifyFetch<{ cartLinesRemove: { cart: unknown; userErrors: Array<{ message: string }> } }>({
    query: CART_LINES_REMOVE,
    variables: { cartId: cart.id, lineIds }
  });
  const updated = res.data?.cartLinesRemove;
  if (!updated || (updated.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartLinesRemove failed: ${JSON.stringify(updated?.userErrors)}`);
  }
  return normalizeCart(updated.cart as never)!;
}

/** Replace the cart's discount codes with the given list. Empty array
 *  clears all codes. Shopify's `cartDiscountCodesUpdate` is the
 *  documented surface for applying promo codes pre-checkout — codes
 *  carry through to the checkout URL automatically. */
export async function applyDiscountCodes(discountCodes: string[]): Promise<Cart> {
  const cart = await getOrCreateCart();
  const res = await shopifyFetch<{
    cartDiscountCodesUpdate: { cart: unknown; userErrors: Array<{ message: string }> };
  }>({
    query: CART_DISCOUNT_CODES_UPDATE,
    variables: { cartId: cart.id, discountCodes }
  });
  const updated = res.data?.cartDiscountCodesUpdate;
  if (!updated || (updated.userErrors?.length ?? 0) > 0) {
    throw new Error(`cartDiscountCodesUpdate failed: ${JSON.stringify(updated?.userErrors)}`);
  }
  return normalizeCart(updated.cart as never)!;
}

export async function fetchCart(): Promise<Cart | null> {
  const id = await readCartId();
  if (!id) return null;
  const res = await shopifyFetch<{ cart: unknown }>({
    query: GET_CART,
    variables: { id },
    cache: "no-store"
  });
  return normalizeCart(res.data?.cart as never);
}
