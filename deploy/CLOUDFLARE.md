# Cloudflare setup

## Current (Phase 1 — static landing + storybook)

Zone `getyangoplay.com` is on Cloudflare Free with these DNS records:

| Record | Content | Proxy |
| --- | --- | --- |
| A `getyangoplay.com` | `139.59.68.250` | ON (orange) |
| CNAME `www` | `getyangoplay.com` | ON |
| A `staging` | `139.59.68.250` | OFF (DNS only) |
| A `storybook` | `139.59.68.250` | OFF (DNS only) |
| A `staging-storybook` | `139.59.68.250` | OFF (DNS only) |
| TXT `_dmarc` | GoDaddy default | OFF (TXT) |

Staging + storybook hostnames are DNS-only because HTTP basic auth composes poorly with CF proxy (and WAF can cause false positives on internal tools).

### SSL/TLS
- Mode: Full (strict).
- Origin cert: Let's Encrypt via Certbot, covers all five hostnames.

### Speed toggles
- Brotli: On (default).
- HTTP/2: On (origin + CF edge).
- HTTP/3 (QUIC): On.
- Early Hints: On.
- Polish: N/A (Pro plan only).
- Rocket Loader: Off (breaks React hydration when Next.js arrives).
- Auto Minify: Off (deprecated from Free UI).

### Cache Rule
One rule for the public landing:
```
Expression: (http.host in {"getyangoplay.com" "www.getyangoplay.com"})
            and (http.request.method eq "GET")
Action: Eligible for cache
Edge TTL: Override origin TTL = 3600s
```

Storybook / staging hostnames aren't proxied, so no CF rules apply to them.

### NS at registrar
GoDaddy (`ns59.domaincontrol.com` / `ns60.domaincontrol.com`) → Cloudflare (NS pair assigned at zone creation, documented in the CF dashboard under Overview → API → Nameservers).

---

## Phase 2 — Next.js migration

When the landing becomes a Next.js app (replacing the static HTML), add these rules **before** cutting traffic over:

### 1. Cache Rule — bypass RSC / Next-Router flight requests

Next.js App Router emits a `Vary: RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch` header on every HTML response. CF Free does not vary the cache key by arbitrary headers, so without this rule a client-side `<Link>` prefetch would receive cached full-page HTML instead of an RSC payload and routing breaks.

```
Expression:
  (http.request.headers["rsc"][0] eq "1")
  or (http.request.headers["next-router-prefetch"][0] eq "1")
  or (http.request.headers["next-router-state-tree"][0] ne "")
Action: Bypass cache
```

This rule must run **first** (highest priority) so RSC requests never touch the edge cache.

### 2. Cache Rule — bypass `/api/*` and Shopify checkout handoff

```
Expression:
  (starts_with(http.request.uri.path, "/api/"))
  or (http.request.uri.path contains "/cart/c/")
Action: Bypass cache
```

### 3. Response Header Transform — normalize Vary for cacheable HTML

Replace the Next.js `Vary: RSC, ...` with `Vary: Accept-Encoding` for non-RSC HTML requests, so CF will actually cache the response at the edge. RSC requests are already bypassed by rule #1, so this is safe.

See yasmina-web `perf/http2-brotli-cachecontrol` branch (PR michaelbrowk/yasmina-web#22) for the exact expression and trade-offs. Copy it directly once Next.js lands.

### 4. `next.config.ts` `headers()` for HTML Cache-Control

Override Next.js's default `s-maxage=31536000,` (trailing comma, no browser cache) with a proper `public, s-maxage=31536000, max-age=300, stale-while-revalidate=3600` scoped to HTML routes. Same diff as yasmina-web `apps/web/next.config.ts`.

### 5. Origin brotli

Already global on the droplet — `/etc/nginx/conf.d/brotli.conf` — no action needed. Applies to all vhosts on the box.

### 6. Known Free-plan limitations

- Cache Key customization (strip `fbclid` / `ttclid` / `utm_*` from cache key) is Pro-only. Without it, each unique ad param creates a separate cache entry. Origin isn't flooded (one miss per unique param value, not continuous) but hit rate suffers. Upgrade to Pro when paid traffic scales up.
- Image Polish is Pro-only. Next.js's `next/image` with `formats: ['image/avif', 'image/webp']` covers most of Polish's benefit from origin.

---

## Reference — Yasmina precedent

The Yasmina project (separate repo, same droplet) went through the same CF Free migration. Commits and tradeoffs are documented in `yasmina-web/deploy/PERF-NOTES.md`. When Phase 2 arrives, mirror that work — expect ~2-3s LCP improvement from Cairo/Muscat over pre-CF baseline.
