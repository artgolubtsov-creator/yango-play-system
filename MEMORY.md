# Yango Play — Project Memory

Высокоуровневые факты о проекте. Обновлять после каждого большого коммита.

## What we're building
- Дизайн-система Yango Play в Storybook (phase 1, текущий этап)
- Лендинги для продажи промокодов на подписку через Shopify (phase 2)
- Деплой на DigitalOcean (phase 3, домен не зарегистрирован)

## Stack snapshot
- Vite 8, React 19, TypeScript ~6.0
- Tailwind CSS v4 (CSS-first config, `@theme` в `src/index.css`)
- Storybook 10 (`@storybook/react-vite`)
- Biome 2 (lint + format)
- pnpm

## Brand / Design tokens
- Источник правды: Figma (ссылку даст пользователь)
- Брендовые цвета: TBD — НЕ ХАРДКОДИТЬ, всегда через Figma MCP
- Шрифты: TBD

## Repo
- GitHub: `michaelbrowk/yango-play-web` (private) — будет создан
- Local: `~/Documents/Me/Projects/Yango Play`

## Infrastructure
- **Не** реюзаем Yasmina droplet (139.59.68.250) и **не** pinkywave/couldhave (46.101.216.23)
- Новый droplet будем поднимать в phase 3
