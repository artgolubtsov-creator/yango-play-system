/**
 * READ-ONLY GUARD: only these GraphQL mutations are allowed against Shopify.
 * Source of truth for the spec's "Production is read-only" rule.
 */
export const ALLOWED_MUTATIONS = new Set([
  "cartCreate",
  "cartLinesAdd",
  "cartLinesUpdate",
  "cartLinesRemove",
  "cartBuyerIdentityUpdate",
  "cartDiscountCodesUpdate",
  "cartNoteUpdate",
  "cartAttributesUpdate"
] as const);

export type AllowedMutation = typeof ALLOWED_MUTATIONS extends Set<infer T> ? T : never;
