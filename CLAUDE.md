# Yango Play — Claude Instructions

## Project Context

- **What**: Landings подключённые к Shopify для продажи промокодов на подписку Yango Play.
- **Phase 1 (done)**: Дизайн-система в Storybook, локально. Все компоненты вытаскиваются из Figma и собираются в storybook.
- **Phase 2 (current)**: Next.js app в `apps/web/`, подключение Shopify Storefront API, выдача промокодов через DPL.
- **Phase 3 (live)**: **Co-host на Yasmina droplet** (`yasmina-prod` 139.59.68.250 BLR1) — Yango Play делит nginx + pm2 с Yasmina на одной box'е. Это финальное решение, не временная мера. SSH через alias `yasmina-droplet` валиден для обоих проектов. Отдельной droplet'ы для Yango Play нет и не планируется.

## Stack

- **Next.js 16 + React 19 + TypeScript** — production app в `apps/web/` (App Router, Turbopack, standalone build for droplet). Это то что хостится на `getyangoplay.com`.
- **Vite 8 + React 19** — Storybook host (`src/` workspace root). Не деплоится как app, только Storybook на `storybook.getyangoplay.com`.
- **Tailwind CSS v4** (`@tailwindcss/vite`) — Storybook. В `apps/web` используем CSS Modules + DS-tokens (`@theme {}` в `src/index.css`).
- **Storybook 10** (`@storybook/react-vite`) — каталог компонентов
- **Biome 2** — lint + format
- **Vitest + Playwright** — тесты через storybook-vitest
- **pnpm 10** — monorepo через `pnpm-workspace.yaml`, web app в `apps/web/`

## Skills Rules — STRICT

Эти правила НЕ опциональны. Каждый раз когда задача попадает в одну из категорий — обязательно вызвать ВСЕ соответствующие скиллы через `Skill` tool **до** написания кода.

### Дизайн (UI компоненты, токены, верстка, стили) → 3 скилла обязательно
1. `emil-design-eng` — Emil Kowalski's философия (UI polish, animation decisions, invisible details)
2. `design-taste-frontend` — Senior UI/UX Engineer (metric-based rules, component architecture)
3. `impeccable` — Pbakaus/impeccable (distinctive, anti-generic frontend)

### Продуктовая фича → +1 скилл
- `gstack` — product development OS

### Маркетинг (копирайт, лендинги, конверсия, ads) → Marketing Skills by Corey Haines
- В зависимости от задачи: `copywriting`, `page-cro`, `marketing-psychology`, `marketing-ideas`, `cold-email`, `email-sequence`, `paid-ads`, `ad-creative`, `launch-strategy`, `signup-flow-cro`, `popup-cro`, `lead-magnets`, `content-strategy`, `community-marketing`, `referral-program`, `pricing-strategy`, `social-content`, `customer-research`, `competitor-alternatives`, `programmatic-seo`, `seo-audit`, `ai-seo`, `schema-markup`, `analytics-tracking`, `ab-test-setup`, `revops`, `churn-prevention`, `paywall-upgrade-cro`, `onboarding-cro`, `form-cro`, `sales-enablement`, `free-tool-strategy`, `product-marketing-context`, `site-architecture`, `copy-editing`

### Производительность (PSI, Lighthouse, images, LCP, bundle) → 1 скилл
- `psi-optimize` — end-to-end perf fixer: sharp-сжатие картинок → WebP, LCP preload + fetchpriority, preconnect hints, script loading. Любой perf task идёт через него, не ad-hoc.

### Комбинации суммируются
- Продуктовая фича + дизайн = 4 скилла (gstack + 3 design)
- Продуктовая фича + дизайн + маркетинг = 5+ скиллов
- Perf + дизайн = psi-optimize + 3 design

## Design System (Figma-first)

- **Перед любой стилизацией** (цвета, spacing, типографика, radii) — открой Figma через `mcp__figma__*` tools и вытащи актуальные токены/контекст. URL → `get_design_context`.
- **НИКОГДА не хардкодить брендовые цвета** — всегда сверять через Figma MCP. Если MCP недоступен — STOP и спросить пользователя.
- **НИКОГДА не заменять image assets** на emoji/placeholders без явного разрешения.
- Токены живут в `src/index.css` под `@theme {}` (Tailwind v4 формат). Каждое имя из Figma → CSS переменная.

## Workflow Orchestration

### 1. Plan Mode Default
- Enter plan mode для ЛЮБОЙ нетривиальной задачи (3+ шагов или архитектурные решения)
- Если что-то идёт не так — STOP и пере-планировать сразу
- Plan mode для verification шагов, не только для билдинга
- Писать детальные specs upfront для уменьшения двусмысленности

### 2. Subagent Strategy
- Использовать subagents либерально чтобы держать main context чистым
- Offload research, exploration, parallel analysis в subagents
- Для сложных задач — больше compute через subagents
- Один таск на subagent для focused execution

### 3. Self-Improvement Loop
- После ЛЮБОЙ коррекции от пользователя: обновить `tasks/lessons.md` с паттерном
- Писать правила для себя, чтобы не повторять ошибку
- Безжалостно итерировать на этих lessons пока mistake rate не упадёт
- Review lessons в начале сессии

### 4. Verification Before Done
- Никогда не маркить task complete без доказательства, что работает
- Diff поведение между main и изменениями когда релевантно
- Спросить себя: "Would a staff engineer approve this?"
- Запустить тесты, проверить логи, продемонстрировать корректность

### 5. Demand Elegance (Balanced)
- Для нетривиальных изменений: pause и спросить "is there a more elegant way?"
- Если фикс выглядит хаки: "Knowing everything I know now, implement the elegant solution"
- Skip для простых очевидных фиксов — не overengineering
- Challenge свою работу до презентации

### 6. Autonomous Bug Fixing
- При баг-репорте: just fix it. Не просить hand-holding
- Указать на логи, ошибки, failing tests — затем resolve
- Zero context switching для пользователя
- Идти и фиксить failing CI tests без указаний

## Task Management

1. **Plan First**: Писать план в `tasks/todo.md` с checkable items
2. **Verify Plan**: Чек-ин перед стартом implementation
3. **Track Progress**: Маркить items complete по ходу
4. **Explain Changes**: High-level summary на каждом шаге
5. **Document Results**: Добавить review секцию в `tasks/todo.md`
6. **Capture Lessons**: Обновить `tasks/lessons.md` после коррекций

## Core Principles

- **Simplicity First**: Каждое изменение максимально просто. Минимальный impact на код.
- **No Laziness**: Найти root cause. Никаких temporary fixes. Senior developer стандарты.
- **Minimal Impact**: Трогать только то что нужно. Никаких side effects с новыми багами.

## Memory & Documentation Hygiene

- После каждого большого коммита — обновить `MEMORY.md` (project facts) и пройтись по `CLAUDE.md` (актуальность)
- Project memory лежит в `~/.claude/projects/-Users-michaelbrowk-Code-yango-play-web/memory/`
- `tasks/todo.md` — текущий план
- `tasks/lessons.md` — копилка lessons-learned (обновлять после КАЖДОЙ коррекции)

## Gift Card Site — current work

### Что строим
Paywall-лендинг для продажи Yango Play gift codes через Shopify. Целевые рынки — UAE / Egypt / Qatar / Kuwait / Oman. **Country влияет только на валюту**, SKU set одинаковый везде (Plus Basic / Plus Premium / Crunchyroll × 1m / 6m / 12m), за исключением 2 кейсов: UAE + 1mo получает дополнительную карточку «Plus Basic + Noon promo», Oman показывает badge `Includes Yango taxi cashback` на Plus Basic.

### Где живёт копи (источник правды)
**Notion** — workspace Yango Play, главная страница «Gift Card Site — Architecture & Copy v3 (2026-04-27)» (`34fd3f3d-f78e-8187-8d4f-f5787e535ab0`) + 4 sub-pages (Master Copy, Service Pages, Country Deltas, Header/Footer + Open questions). Любые правки копи — сначала туда, потом в код. Детали в memory `reference_gift_card_notion.md`.

### Wireframe (текущая итерация)
- **Файлы:** `landing/wireframe/index.html` + `wireframe.css` (статичные HTML, без React/router/билда)
- **URL:** `https://staging.getyangoplay.com/wireframe/` (basic auth, тот же что storybook)
- **Стиль:** greybox — neutral grays, system font, без brand colors / иллюстраций / анимаций. Цель — review копи маркетологами, не финальный дизайн.
- **Деплой:** через тот же rsync что и `landing/index.html` (`landing/` → `/opt/yango-play-web/staging/landing/` в `deploy.yml`).
- **Branch:** `feature/wireframe-v3` → fast-forward `staging` → `main` после апрува копи. PR #4 открыт, **в main НЕ мержить** до апрува. Prod URL `getyangoplay.com/wireframe/` сейчас 404.

### Greybox-first принцип
**Перед production design** делать greybox-версию для маркетологов. Brand colors / иллюстрации из `brand-context/` / анимации / реальные components из `src/components/` — только ПОСЛЕ апрува копи. Деталь в memory `feedback_greybox_first.md`.

### Phase 2 переход
После апрува копи + подключения Shopify checkout:
- Перенести `landing/wireframe/` → реальный SPA (Next.js app/Vite app routes)
- Применить brand-identity из `brand-context/visual-identity.md`
- Подключить design-system components (`src/components/Button` etc.)
- `Buy now` → Shopify cart/checkout
- Sentry: `@sentry/react` → `@sentry/nextjs`, добавить `pnpm build` + `dist/` rsync в `deploy.yml`
- Цены: финансы заполняют Egypt/Qatar/Kuwait/Oman SKU prices (UAE есть из v2-брифа)

## Deploy

- **Hosting:** Yasmina droplet co-host (`yasmina-prod` 139.59.68.250 BLR1). nginx vhosts + pm2 apps shared с Yasmina. SSH alias `yasmina-droplet`.
- **GitHub repo:** `michaelbrowk/yango-play-web` (private)
- **CI:** `.github/workflows/deploy.yml` — push to `staging` ветку = staging deploy, push to `main` = **prod deploy** (treat with care, всегда подтверждать перед push).
- **Live URLs:**
  - `https://getyangoplay.com/` (prod, Next.js, Cloudflare proxy ON)
  - `https://staging.getyangoplay.com/` (staging, basic auth, DNS-only)
  - `https://storybook.getyangoplay.com/` (prod storybook, basic auth)
  - `https://staging-storybook.getyangoplay.com/` (staging storybook, basic auth)
- **PM2 apps:** `yango-play-prod` (port 3005), `yango-play-staging` (port 3006). Ecosystem at `/opt/yango-play-web/deploy/pm2-yango-play.config.cjs`.
- **Env files:** `/etc/yango-play/.env.prod` + `/etc/yango-play/.env.staging` (root:root chmod 600). Provisioned by CI from GH secrets `YANGO_PLAY_ENV_PROD` / `YANGO_PLAY_ENV_STAGING`. **Никогда не редактировать руками на droplet** — следующий deploy перезапишет.
- **Code delivery:** через Code Selling App - DPL на Shopify. Email-шаблон с CTA на `getyangoplay.com/welcome?code=:only_code:` = bridge между Shopify thank-you и нашей welcome page. См memory `project_dpl_email_integration.md`.

## Marketing & analytics trackers — env gating (важно)

Маркетинговые/аналитические счётчики (GTM, Clarity) грузятся **только на prod hostname** (`getyangoplay.com` / `www.getyangoplay.com`). На `staging.getyangoplay.com`, localhost, preview-доменах — **не грузятся**, чтобы не пушить тестовый трафик в Google Ads / Clarity / GA дашборды и не портить аналитику маркетологам.

Реализация в `landing/index.html`:
```js
window.IS_PROD = location.hostname === "getyangoplay.com" || location.hostname === "www.getyangoplay.com";
```
GTM и Clarity inline snippets обёрнуты в `if (window.IS_PROD) { ... }`. Sentry — НЕ обёрнут (нужен на staging для error tracking, у Sentry свой `environment` field разделяет дашборды).

При добавлении нового домена в prod (новые TLD, custom domains) — расширить `IS_PROD` check, иначе новые трекеры просто не сработают. Whitelist > blacklist.

## Analytics — Microsoft Clarity

- **Project**: Yango Play, ID `wemgzlqlxj` (owner: `mishadvoinyakov@gmail.com`)
- **Где установлен**: `landing/index.html` (`<head>`, inline snippet, обёрнут в `if (window.IS_PROD)`). Staging / Storybook / wireframe / localhost — БЕЗ Clarity
- **Phase 2 (real landings)**: тот же snippet (project ID `wemgzlqlxj`) положить в корневой template выбранного фреймворка (Next.js `app/layout.tsx` `<head>` или Vite root `index.html`) с тем же env-gating. Покроет все страницы/роуты автоматом.
- **Не создавать второй проект** — один `wemgzlqlxj` на весь домен (включая будущие `/checkout`, `/promo/*` и т.д.)

## Marketing — Google Tag Manager

- **Container**: `GTM-TMHTGZ5F` (owned by marketing team — для настройки ставок и рекламы: Google Ads, Meta Pixel, conversion tracking и т.д.)
- **Где установлен**: `landing/index.html` — `<head>` snippet **после** Sentry Loader, **перед** Clarity, обёрнут в `if (window.IS_PROD)`. `<noscript>` iframe — сразу после `<body>` (degenerate fallback для отключённого JS, на staging фактически не сработает т.к. JS включён). Wireframe / Storybook — БЕЗ GTM.
- **Порядок в `<head>`**: 1) Sentry Loader (errors first, чтобы ловить ошибки внутри GTM-загрузки) → 2) GTM (выше всех маркетинг-скриптов как требует Google) → 3) Clarity.
- **Phase 2 (real landings)**: тот же container `GTM-TMHTGZ5F` положить в корневой template (Next.js `app/layout.tsx` — `<head>` snippet + `<body>` `<noscript>` iframe; Vite — root `index.html`). Один контейнер на весь домен, все pixels/tags маркетологи добавляют через GTM UI без code changes. Сохранить env-gating через `window.IS_PROD` или Next.js `process.env.NODE_ENV === 'production' && hostname check`.
- **Не создавать второй контейнер** — один `GTM-TMHTGZ5F` на весь домен (включая будущие `/checkout`, `/promo/*`).

## Observability — Sentry

- **Org**: `michael-browk` (`michael-browk.sentry.io`). **Project**: `yango-play-web` (React platform, переключить на Next.js в Phase 2).
- **DSN public key**: `23f51c01434f1687fe88e9b98c76f7c2`. Полный DSN в GH secret `VITE_SENTRY_DSN` (prod + staging environments). Org auth token для source-map upload в CI — `SENTRY_AUTH_TOKEN` (тот же в обеих envs).
- **Phase 1 (сейчас) — static landing**: async Sentry Loader Script в `<head>` у `landing/index.html` (перед Clarity). `environment` — computed из hostname (`staging.` prefix → staging, иначе production). `tracesSampleRate: 0` (static HTML, транзакций нет). `beforeSend` фильтрует in-app browsers (FB/IG/TT/Threads/Twitter webviews) если stacktrace не содержит наш код.
- **Vite React app (dormant)**: `src/main.tsx` инициализирует `@sentry/react` когда `VITE_SENTRY_DSN` выставлен. Сейчас app не деплоится — код готов под Phase 2 миграцию на SPA/Next.js. `vite.config.ts` содержит `sentryVitePlugin` который uploadит source maps при `SENTRY_AUTH_TOKEN`, иначе self-disable.
- **Phase 2 TODO**: переключить platform в Sentry project на Next.js, поменять `@sentry/react` → `@sentry/nextjs` в `src/main.tsx` / новом `sentry.client.config.ts`, добавить `pnpm build` + rsync `dist/` в `deploy.yml`, пересчитать `tracesSampleRate` под реальный трафик (при 600k–1.5M MAU Free план 10k perf units требует 0.001–0.005, иначе Pro upgrade), включить Session Replays (Pro), добавить `tunnelRoute` для обхода ad-blockers.
- **Known caveat**: Sentry Loader из `js.sentry-cdn.com` блокируется частью ad-blockers (видно в dev-профиле с uBlock Origin). Ожидаемый loss 5–20% от трафика. Митигация — self-hosted proxy под `/monitoring/` через nginx, но откладываем до Phase 2 когда появится реальный SPA с `tunnelRoute` поддержкой из коробки.
- **Alerts → Telegram**: НЕ настраиваем email Alert Rules. На уровне org `michael-browk` подключён Internal Integration "Telegram Relay" — все issue события (created/resolved/regression/etc) идут через org-wide webhook → CF Worker `sentry-to-telegram` (`alerts.getyasmina.com`) → Telegram-группа `-1003895638598` ("Landings / Alerts"). Routing по project slug в `wrangler.toml` Worker'а — `yango-play-web` уже там. Доп. Spike rules — добавлять через Sentry UI (API не работает), action `Send a notification via Telegram Relay`. Worker repo — `~/Documents/Me/Projects/sentry-to-telegram/`.
- **Deploy notifications**: `deploy.yml` после Verify шлёт POST на `alerts.getyasmina.com/deploy` (env/project/host/commits/run_url) → тот же TG-канал. `continue-on-error: true` чтобы упавший notif не валил деплой. Phase 2 TODO — добавить changed_pages эвристику по `app/[locale]/**/page.tsx` (образец в `yasmina-web` deploy.yml).

## Commands

```bash
pnpm dev              # Vite dev server (для лендингов потом)
pnpm storybook        # Storybook на :6006 — главное для phase 1
pnpm build            # build app
pnpm build-storybook  # build статический storybook
pnpm lint             # biome check
pnpm format           # biome check --write
pnpm typecheck        # tsc --noEmit
pnpm test             # vitest run (+ storybook tests)
```
