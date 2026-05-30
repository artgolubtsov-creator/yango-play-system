#!/usr/bin/env node
/**
 * Generate src/components/Icon/icons.generated.ts from src/assets/icons/.
 *
 * For each icon folder, finds its 24×24 SVG file(s), normalizes the markup
 * (strip <svg> wrapper, replace literal `fill="black"` / `#000` with
 * `currentColor` so icons inherit text color), and emits a registry keyed by
 * a stable English slug.
 *
 * Variant detection (per folder):
 *   "Type=fill, Size=24.svg" + "Type=outline, Size=24.svg" → fill / outline
 *   "RTL=off, Size=24.svg"   + "RTL=on, Size=24.svg"      → ltr / rtl
 *   "Size=24.svg" + "Size=24-1.svg"                       → default / alt
 *   "Size=24.svg" alone                                   → default
 *
 * Run: pnpm icons
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "src/assets/icons");
const OUT = join(ROOT, "src/components/Icon/icons.generated.ts");

// Russian folder name → English slug. Keep slugs short, kebab-case, no
// reserved JS words. Update here when designers add new icons.
const RU_TO_SLUG = {
	"18+": "age-18-plus",
	Авто: "auto",
	Альбом: "album",
	Аудиокниги: "audiobooks",
	Безопасность: "security",
	Вверх: "arrow-up",
	Вниз: "arrow-down",
	Внимание: "warning",
	"Во весь экран": "fullscreen",
	Воспроизведение: "play",
	Вотсап: "whatsapp",
	Вперед: "arrow-forward",
	"Вперед на 10 сек": "forward-10",
	"Выбор языка": "language",
	Выход: "exit",
	Главная: "home",
	Гуглплей: "google-play",
	Добавление: "add",
	"Добавление в очередь": "add-to-queue",
	Заблокировано: "locked",
	Загрузка: "downloading",
	"Закрыть или удалить": "close",
	Звук: "volume",
	"Звук выключен": "volume-off",
	"Звук средний": "volume-medium",
	"Игровая консоль": "gamepad",
	Избранное: "bookmark",
	Инстаграм: "instagram",
	Информация: "info",
	Исполнитель: "artist",
	"Картинка в картинке": "picture-in-picture",
	"Кино и сериалы": "movies",
	Копировать: "copy",
	Кранчролл: "crunchyroll",
	Любимое: "favorite",
	Молния: "lightning",
	Моё: "my-library",
	Музыкальные: "music",
	Назад: "arrow-back",
	"Назад из всего экрана": "exit-fullscreen",
	"Назад на 10 сек": "rewind-10",
	Налево: "chevron-left",
	Направо: "chevron-right",
	Настройки: "settings",
	"Не нравится": "thumb-down",
	"Не рекомендовать": "block",
	"Не хочу смотреть": "not-interested",
	Неизвестное: "unknown",
	Нелюбимое: "unfavorite",
	"Нецензурная лексика": "explicit",
	"Новая вкладка": "new-tab",
	Ноутбук: "laptop",
	Нравится: "thumb-up",
	Обновить: "refresh",
	"Окей или успех": "check",
	Оплата: "payment",
	"Открыть в новом окне": "open-in-new",
	Пауза: "pause",
	Переименовать: "rename",
	Перемешать: "shuffle",
	"Перемотка вперед": "fast-forward",
	"Перемотка назад": "rewind",
	Планшет: "tablet",
	Поворот: "rotate",
	Повторить: "repeat",
	Подарок: "gift",
	Подписка: "subscription",
	Подписки: "subscriptions",
	Поиск: "search",
	Пользователи: "users",
	Пользователь: "user",
	Просмотрено: "watched",
	"Растянуть видео": "stretch",
	"Сделать фото": "camera",
	"Сезоны и серии": "episodes",
	Синхронизация: "sync",
	Скачать: "download",
	"Скачать один раз": "download-once",
	"Скорость воспроизведения": "playback-speed",
	"Следующий в очереди": "next-in-queue",
	"Следующий тайтл": "next-title",
	Список: "list",
	Станция: "station",
	Стоп: "stop",
	Субтитры: "subtitles",
	ТВ: "tv",
	Твиттер: "twitter",
	"Текст песни": "lyrics",
	Телеканалы: "channels",
	Телефон: "phone",
	Тикток: "tiktok",
	Трейлер: "trailer",
	Увеличить: "zoom-in",
	"Удалить символ": "backspace",
	Уменьшить: "zoom-out",
	Фейсбук: "facebook",
	"Фото альбом": "photo-album",
	Шеринг: "share",
	"Эпл ТВ": "apple-tv",
	Эпстор: "app-store",
	Ютюб: "youtube",
	"Яндекс Музыка": "yandex-music",
};

const SIZE = 24;
const SUBDIR = "Yango Play icon";

// Match any of: "Type=fill, Size=24.svg", "RTL=off, Size=24.svg", "Size=24.svg",
// "Size=24-1.svg". Returns { type, rtl, dup } or null if not 24px.
function parseFile(name) {
	if (!name.includes(`Size=${SIZE}`)) return null;
	const m = {
		type: name.match(/Type=(fill|outline)/)?.[1],
		rtl: name.match(/RTL=(off|on)/)?.[1],
		dup: /Size=\d+-1/.test(name),
	};
	return m;
}

function pickVariants(files) {
	const parsed = files.map((f) => ({ f, p: parseFile(f) })).filter((x) => x.p);

	const variants = {};
	const hasType = parsed.some((x) => x.p.type);
	const hasRtl = parsed.some((x) => x.p.rtl);

	if (hasType) {
		// Type=fill / Type=outline; -1 dup within a type → "<type>-alt".
		for (const x of parsed) {
			if (!x.p.type) continue;
			const key = x.p.dup ? `${x.p.type}-alt` : x.p.type;
			variants[key] = x.f;
		}
	} else if (hasRtl) {
		// RTL=off → ltr, RTL=on → rtl. -1 within RTL is unexpected; preserve as -alt.
		for (const x of parsed) {
			if (x.p.rtl == null) continue;
			const base = x.p.rtl === "off" ? "ltr" : "rtl";
			variants[x.p.dup ? `${base}-alt` : base] = x.f;
		}
	} else {
		// Plain Size=24 (+ optional Size=24-1) — Figma export without a Type/RTL tag.
		for (const x of parsed) {
			variants[x.p.dup ? "alt" : "default"] = x.f;
		}
	}
	return variants;
}

// Strip <svg ...> wrapper, return inner XML. Force currentColor.
function normalize(svgRaw) {
	let inner = svgRaw
		.replace(/<\?xml[^?]*\?>\s*/i, "")
		.replace(/<svg[^>]*>/i, "")
		.replace(/<\/svg>\s*$/i, "")
		.trim();
	inner = inner.replace(/fill="(#000000|#000|black)"/gi, 'fill="currentColor"');
	inner = inner.replace(
		/stroke="(#000000|#000|black)"/gi,
		'stroke="currentColor"',
	);
	// Collapse whitespace inside SVG to keep registry small.
	return inner.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
}

function tsLiteral(s) {
	return `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

const folders = readdirSync(SRC, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name)
	.sort();

const out = [];
const missingTranslations = [];
const seenSlugs = new Set();

for (const folder of folders) {
	const slug = RU_TO_SLUG[folder];
	if (!slug) {
		missingTranslations.push(folder);
		continue;
	}
	if (seenSlugs.has(slug)) {
		console.error(`Duplicate slug "${slug}" for folder "${folder}"`);
		process.exit(1);
	}
	seenSlugs.add(slug);

	const iconDir = join(SRC, folder, SUBDIR);
	let files;
	try {
		files = readdirSync(iconDir);
	} catch {
		console.warn(`No "${SUBDIR}" subdir in "${folder}", skipping`);
		continue;
	}
	const variants = pickVariants(files);
	if (Object.keys(variants).length === 0) {
		console.warn(`No 24px SVG found in "${folder}", skipping`);
		continue;
	}

	const variantData = {};
	for (const [vName, file] of Object.entries(variants)) {
		const raw = readFileSync(join(iconDir, file), "utf8");
		variantData[vName] = normalize(raw);
	}

	out.push({ slug, ru: folder, variants: variantData });
}

if (missingTranslations.length) {
	console.error("Missing RU→slug translations:");
	for (const r of missingTranslations) console.error(`  "${r}"`);
	process.exit(1);
}

const variantSummary = {};
for (const e of out) {
	const key = Object.keys(e.variants).sort().join("/");
	variantSummary[key] = (variantSummary[key] ?? 0) + 1;
}

const tsBody = out
	.map((e) => {
		const variantsObj = Object.entries(e.variants)
			.map(([k, v]) => `\t\t${tsLiteral(k)}: ${tsLiteral(v)},`)
			.join("\n");
		return `\t"${e.slug}": {
\t\tru: ${tsLiteral(e.ru)},
\t\tvariants: {
${variantsObj}
\t\t},
\t},`;
	})
	.join("\n");

const ts = `/* eslint-disable */
/**
 * Auto-generated by scripts/generate-icons.mjs from src/assets/icons/.
 * Do not edit by hand. Regenerate with: pnpm icons.
 *
 * ${out.length} icons · variant patterns: ${Object.entries(variantSummary)
		.map(([k, v]) => `${k} (${v})`)
		.join(", ")}
 */

export const icons = {
${tsBody}
} as const;

export type IconName = keyof typeof icons;
export type IconVariantOf<N extends IconName> = keyof (typeof icons)[N]["variants"];
`;

writeFileSync(OUT, ts);
console.log(
	`✓ Wrote ${out.length} icons → src/components/Icon/icons.generated.ts (${(ts.length / 1024).toFixed(1)} KB)`,
);
console.log("  Variant patterns:");
for (const [k, v] of Object.entries(variantSummary))
	console.log(`    ${k}: ${v}`);
