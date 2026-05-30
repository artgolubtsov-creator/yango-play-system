# Yango Play web app (Phase 2)

Headless Next.js storefront on top of Shopify (`pgcrwf-r1.myshopify.com`).
Code-pattern mirrors the Yasmina project (`~/Code/yasmina/apps/web/lib/shopify/`).

## Status

Skeleton scaffolded. Awaiting:

- [ ] Shopify Storefront / Customer / Admin tokens — Misha provisions via Headless sales channel
- [ ] First product fetched end-to-end (`/api/product/[handle]`)
- [ ] PDP cards wired to wireframe v5 copy + design tokens from Storybook
- [ ] Cart → `checkoutUrl` redirect → Shopify-hosted checkout
- [ ] `/success` route with `PURCHASE_COMP_*` dataLayer push
- [ ] Deploy workflow (PM2 + nginx on DigitalOcean droplet, mirroring Yasmina pipeline)

Track in `tasks/todo.md` at repo root.

## iCloud-path warning

This app lives in `~/Code/yango-play-web/`, **not** in `~/Library/Mobile Documents/...iCloud Drive/...`.
pnpm hangs on hardlinks inside iCloud-synced directories. iCloud copy stays as backup; all
active dev happens here. Yasmina hit the same trap — same fix.

## Local setup

```bash
cd ~/Code/yango-play-web/apps/web
cp .env.local.example .env.local
# Fill in tokens from 1Password / Shopify Headless channel
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Shopify integration

- `lib/shopify/client.ts` — `shopifyFetch` with a GraphQL READ-ONLY guard
  (`assertReadOnly`). Production Shopify is read-only: only `cart*` and
  `customer*` mutations are allowed. Adding a write to anything else (products,
  inventory, prices, metaobjects) throws. Source of truth in `constants.ts`
  `ALLOWED_MUTATIONS`.
- `lib/shopify/queries.ts` — GraphQL fragments + cart mutations.
- `lib/shopify/cart-actions.ts` — server actions; cart id persisted in
  `yangoplay_cart_id` cookie (30 days).
- `lib/shopify/normalize.ts` / `products.ts` / `types.ts` — shape conversion.
- `lib/analytics/events.ts` — GTM dataLayer event taxonomy
  (`CLICK_CARD_<TIER>_<DURATION>_<COUNTRY>`, `PURCHASE_COMP_*`) per
  `SPARKCREATIVE-2676 – Tracking Codes`.

## Architecture decision: checkout & code delivery

- **Checkout** — Shopify-hosted (redirect from `cart.checkoutUrl`). Not embedded.
- **Code delivery** — `Code Selling App - DPL` (installed in store admin) renders
  the purchased key block on the Shopify Thank-you page, plus email + Twilio SMS.
  Settings: `Paid` status trigger, 30s delay, `Process High-Risk Orders` off,
  `Allow partial code fulfilment` on.
- **Cross-domain `PURCHASE_COMP_*`** — Shopify Thank-you redirects back to
  `https://getyangoplay.com/success?order=<id>&sku=<handle>`. Our `/success` route
  pushes the event to `dataLayer` so all marketing pixels (Yandex Metrica,
  GA, Meta/TikTok/Google Ads via Aleph) fire from our own domain under GTM
  container `GTM-TMHTGZ5F`.
- **WhatsApp code delivery** — Infobip Web SDK navigated through GTM (not React).
  Marketers attach via GTM admin UI. `dataLayer.push({event: 'purchase', ...})`
  is the only contract we own.

## SKU naming convention

Shopify product handles follow `<tier>-<duration>-<country>`:

| Tier | Duration | Country |
| --- | --- | --- |
| `basic` | `1m` | `ae` |
| `premium` | `6m` | `eg` |
| `crunchyroll` | `12m` | `qa` / `kw` / `om` |

GTM events derive from the same tuple, uppercased: `CLICK_CARD_BASIC_6M_EG`,
`PURCHASE_COMP_PREMIUM_12M_AE`.

Final SKU set TBD with Pavel Merkulov / Dmitriy Lap: currently 3 tiers × 3
durations × 5 countries = 45 variants; one UAE delta (`+ 1mo Noon` for Plus
Basic 1m AE) and one Oman delta (badge-only, same SKU).
