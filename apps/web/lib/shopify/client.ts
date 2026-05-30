import { ALLOWED_MUTATIONS } from "./constants";
import type { ShopifyResponse } from "./types";

export const READ_ONLY_VIOLATION = "READ-ONLY VIOLATION: production Shopify cannot be modified. Only cart* mutations are allowed. See feedback_readonly_prod memory.";

type FetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
  /**
   * When true, uses SHOPIFY_STOREFRONT_PRIVATE_TOKEN (server-only).
   * Default false uses NEXT_PUBLIC_SHOPIFY_STOREFRONT_PUBLIC_TOKEN.
   */
  serverOnly?: boolean;
  /** Next.js fetch cache opts */
  cache?: RequestCache;
  next?: { revalidate?: number; tags?: string[] };
};

/**
 * Strip GraphQL string literals (block + single-line, escape-aware) and `#` line
 * comments so further parsing sees only structural syntax.
 */
function stripStringsAndComments(query: string): string {
  return query
    // block strings """ ... """ (non-greedy, multiline)
    .replace(/"""[\s\S]*?"""/g, '""')
    // single-line strings with escape support
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    // GraphQL line comments
    .replace(/#[^\n]*/g, "");
}

/**
 * Detect top-level field names of a mutation operation.
 * Returns an array of all top-level field names (after alias stripping) inside
 * the mutation body, or null if the query is not a mutation.
 *
 * Uses a brace-depth tokenizer so it correctly handles multi-field mutations,
 * aliases, nested selection sets, variable definitions, and arguments.
 */
export function extractMutationName(query: string): string[] | null {
  const src = stripStringsAndComments(query);

  // Find a top-level `mutation` keyword (depth 0 — not inside any selection set
  // and not used as an alias or field name in a query).
  const re = /\bmutation\b/g;
  let depth = 0;
  let mutationIdx = -1;
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "{") {
      depth++;
      i++;
      continue;
    }
    if (ch === "}") {
      depth--;
      i++;
      continue;
    }
    if (depth === 0 && (ch === "m" || ch === "M")) {
      re.lastIndex = i;
      const m = re.exec(src);
      if (m && m.index === i) {
        // Ensure not used as alias: `mutation:` is an alias, not the operation.
        // Skip whitespace after the keyword and reject if next non-space is `:`.
        let j = i + m[0].length;
        while (j < src.length && /\s/.test(src[j]!)) j++;
        if (src[j] !== ":") {
          mutationIdx = i;
          break;
        }
        i = j;
        continue;
      }
    }
    i++;
  }

  if (mutationIdx === -1) return null;

  // Find the opening `{` of the mutation body, skipping operation name and
  // variable definitions `(...)`.
  let k = mutationIdx + "mutation".length;
  let parenDepth = 0;
  while (k < src.length) {
    const ch = src[k]!;
    if (ch === "(") parenDepth++;
    else if (ch === ")") parenDepth--;
    else if (ch === "{" && parenDepth === 0) break;
    k++;
  }
  if (k >= src.length) return [];

  // Walk the body collecting top-level field names (depth 1 inside body).
  const bodyStart = k + 1;
  const fields: string[] = [];
  let bodyDepth = 1;
  let argDepth = 0;
  let p = bodyStart;
  // We are at the start of a possible field at depth 1.
  while (p < src.length && bodyDepth > 0) {
    const ch = src[p]!;
    if (argDepth > 0) {
      if (ch === "(") argDepth++;
      else if (ch === ")") argDepth--;
      p++;
      continue;
    }
    if (ch === "(") {
      argDepth++;
      p++;
      continue;
    }
    if (ch === "{") {
      bodyDepth++;
      p++;
      continue;
    }
    if (ch === "}") {
      bodyDepth--;
      p++;
      continue;
    }
    // At depth 1, look for an identifier (potential field or alias).
    if (bodyDepth === 1 && /[A-Za-z_]/.test(ch)) {
      const start = p;
      while (p < src.length && /[A-Za-z0-9_]/.test(src[p]!)) p++;
      const ident = src.slice(start, p);
      // Skip whitespace and check for alias (`:`).
      let q = p;
      while (q < src.length && /\s/.test(src[q]!)) q++;
      if (src[q] === ":") {
        // ident is alias; the real field name follows
        q++;
        while (q < src.length && /\s/.test(src[q]!)) q++;
        const realStart = q;
        while (q < src.length && /[A-Za-z0-9_]/.test(src[q]!)) q++;
        const realName = src.slice(realStart, q);
        if (realName) fields.push(realName);
        p = q;
      } else {
        fields.push(ident);
      }
      continue;
    }
    p++;
  }

  return fields;
}

/**
 * Read-only guard. Throws if the query is a mutation outside the cart whitelist.
 */
export function assertReadOnly(query: string): void {
  const fields = extractMutationName(query);
  if (fields === null) return;
  for (const name of fields) {
    if (!(ALLOWED_MUTATIONS as Set<string>).has(name)) {
      throw new Error(`${READ_ONLY_VIOLATION} Attempted: ${name}`);
    }
  }
}

export async function shopifyFetch<T>(options: FetchOptions): Promise<ShopifyResponse<T>> {
  assertReadOnly(options.query);

  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const version = process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2026-04";
  const token = options.serverOnly
    ? process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN
    : process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_PUBLIC_TOKEN;

  if (!domain) throw new Error("SHOPIFY_STORE_DOMAIN env var is missing");
  if (!token) throw new Error(`Shopify ${options.serverOnly ? "private" : "public"} token env var is missing`);

  const endpoint = `https://${domain}/api/${version}/graphql.json`;

  const init: RequestInit & { next?: FetchOptions["next"] } = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token
    },
    body: JSON.stringify({ query: options.query, variables: options.variables ?? {} })
  };
  if (options.cache) init.cache = options.cache;
  if (options.next) init.next = options.next;

  const res = await fetch(endpoint, init);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Shopify ${res.status}: ${text}`);
  }

  const json = (await res.json()) as ShopifyResponse<T>;
  if (json.errors && json.errors.length > 0) {
    throw new Error(`Shopify errors: ${json.errors.map((e) => e.message).join("; ")}`);
  }
  return json;
}
