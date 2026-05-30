import type { Meta, StoryObj } from "@storybook/react-vite";
import darkTokens from "../../styles/tokens/Dark.tokens.json";
import lightTokens from "../../styles/tokens/Light.tokens.json";

type FigmaColor = {
	$type: "color";
	$value: { components: [number, number, number]; alpha: number; hex: string };
};
type FigmaGroup = Record<string, FigmaColor>;
type FigmaTokens = Record<string, FigmaGroup | unknown>;

const NUM_WORDS: Record<string, string> = {
	one: "1",
	two: "2",
	three: "3",
	four: "4",
	five: "5",
	six: "6",
	seven: "7",
	eight: "8",
	nine: "9",
	ten: "10",
	eleven: "11",
};
const GROUP_RENAMES: Record<string, string> = { Buttons: "button" };
const ACRONYMS: Record<string, string> = { iOS: "ios" };

function kebab(s: string) {
	let str = s;
	for (const [k, v] of Object.entries(ACRONYMS)) str = str.replaceAll(k, v);
	return str
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.replace(/[\s_]+/g, "-")
		.toLowerCase()
		.replace(/[^a-z0-9-]/g, "");
}
function tokenSlug(name: string) {
	return name
		.split(/\s+/)
		.map((p) => NUM_WORDS[kebab(p)] ?? kebab(p))
		.filter(Boolean)
		.join("-");
}
function groupSlug(g: string) {
	return GROUP_RENAMES[g] ?? kebab(g);
}
function fmt(c: FigmaColor["$value"]) {
	if (c.alpha >= 0.9999) return c.hex.toUpperCase();
	const a = Math.round(c.alpha * 1000) / 1000;
	return `${c.hex.toUpperCase()} · α ${a}`;
}

type Swatch = {
	group: string;
	name: string;
	varName: string;
	className: string;
	light: string;
	dark: string;
	figmaPath: string;
};

function build(): Map<string, Swatch[]> {
	const map = new Map<string, Swatch[]>();
	const light = lightTokens as FigmaTokens;
	const dark = darkTokens as FigmaTokens;
	for (const [group, children] of Object.entries(light)) {
		if (group.startsWith("$")) continue;
		const list: Swatch[] = [];
		const dGroup = dark[group] as FigmaGroup | undefined;
		for (const [name, def] of Object.entries(children as FigmaGroup)) {
			if (def.$type !== "color") continue;
			const slug = `${groupSlug(group)}-${tokenSlug(name)}`;
			const dDef = dGroup?.[name];
			list.push({
				group,
				name,
				varName: `--color-${slug}`,
				className: `bg-${slug}`,
				light: fmt(def.$value),
				dark: dDef ? fmt(dDef.$value) : "—",
				figmaPath: `${group}/${name}`,
			});
		}
		map.set(group, list);
	}
	return map;
}

const groups = build();
const total = [...groups.values()].reduce((n, l) => n + l.length, 0);

// Tiny CSS checkerboard so alpha-channel swatches read clearly against the page.
const CHECKER = {
	backgroundImage:
		"linear-gradient(45deg, rgb(0 0 0 / 0.06) 25%, transparent 25%), linear-gradient(-45deg, rgb(0 0 0 / 0.06) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgb(0 0 0 / 0.06) 75%), linear-gradient(-45deg, transparent 75%, rgb(0 0 0 / 0.06) 75%)",
	backgroundSize: "12px 12px",
	backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
};

function Swatch({ s }: { s: Swatch }) {
	return (
		<li className="grid grid-cols-[120px_1fr_auto] gap-6 items-center py-5 border-t border-[var(--color-fill-8)]">
			<div
				className="aspect-[3/2] rounded-md ring-1 ring-[var(--color-fill-8)] overflow-hidden"
				style={CHECKER}
			>
				<div
					className="w-full h-full"
					style={{ background: `var(${s.varName})` }}
				/>
			</div>
			<div>
				<p className="text-body-1-medium text-[var(--color-fill-1)]">
					{s.name}
				</p>
				<p className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] mt-1">
					{s.className} ·{" "}
					<span className="text-[var(--color-fill-1)]">{s.varName}</span>
				</p>
			</div>
			<dl className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 min-w-[220px]">
				<dt className="opacity-50">light</dt>
				<dd className="text-[var(--color-fill-1)]">{s.light}</dd>
				<dt className="opacity-50">dark</dt>
				<dd>{s.dark}</dd>
				<dt className="opacity-50">figma</dt>
				<dd>{s.figmaPath}</dd>
			</dl>
		</li>
	);
}

function GroupBlock({ name, items }: { name: string; items: Swatch[] }) {
	return (
		<section className="border-t border-[var(--color-fill-8)]">
			<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 py-8 lg:py-10">
				<h2 className="text-title-3-semibold text-[var(--color-fill-1)]">
					{name}
				</h2>
				<p className="text-body-2-regular text-[var(--color-fill-5)] max-w-[40ch]">
					{describe(name)}
				</p>
			</header>
			<ol className="pb-8 lg:pb-12">
				{items.map((s) => (
					<Swatch key={s.varName} s={s} />
				))}
			</ol>
		</section>
	);
}

function describe(group: string): string {
	switch (group) {
		case "Accent":
			return "Бренд-акцент Yango Play (Sugar Grape). Используется для CTA, ссылок, фокусных состояний.";
		case "Fill":
			return "Цвета текста, иконок и сплошных контентных слоёв. Шкала 1→11 идёт от максимального контраста к минимальному.";
		case "Surface":
			return "Фоны и контейнеры. Highlight — тонкая подложка для подсветки. Inverted — для контентных карточек на противоположной теме.";
		case "Buttons":
			return "Заливки кнопок: Primary / Secondary / Inverted и три экстра-варианта.";
		case "System":
			return "Системные семантические цвета: hint, error, success, и навбар-плашки iOS / Android.";
		case "Plus":
			return "Цвета подписки Yango Plus. Solid 1 / 2 — пара для градиента.";
		default:
			return "";
	}
}

const meta: Meta = {
	title: "Foundations/Colors",
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"Цветовые токены Yango Play — выгружены 1:1 из Figma (W3C Design Tokens JSON). Переключатель темы в тулбаре наверху меняет значения через [data-theme] на html.",
			},
		},
	},
};

export default meta;

export const Specimen: StoryObj = {
	render: () => (
		<main className="min-h-screen bg-[var(--color-surface-1)] text-[var(--color-fill-1)]">
			<div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-16 lg:py-24">
				<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 pb-16 lg:pb-24">
					<div>
						<p className="font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-[var(--color-fill-5)] mb-6">
							Yango Play · Foundations
						</p>
						<h1 className="text-display-xxxl text-[var(--color-fill-1)] text-balance">
							Colors
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">tokens</dt>
							<dd className="text-[var(--color-fill-1)]">{total}</dd>
							<dt className="opacity-50">groups</dt>
							<dd>{groups.size}</dd>
							<dt className="opacity-50">themes</dt>
							<dd>light · dark</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · W3C tokens JSON</dd>
							<dt className="opacity-50">regen</dt>
							<dd>pnpm tokens</dd>
						</dl>
					</div>
				</header>

				{[...groups.entries()].map(([name, items]) => (
					<GroupBlock key={name} name={name} items={items} />
				))}

				<section className="border-t border-[var(--color-fill-8)]">
					<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 py-8 lg:py-10">
						<h2 className="text-title-3-semibold text-[var(--color-fill-1)]">
							Gradients
						</h2>
						<p className="text-body-2-regular text-[var(--color-fill-5)] max-w-[40ch]">
							Брендовые градиенты — независимы от темы. Accent для основных CTA,
							Plus для transactional кнопок (подписка, чекаут).
						</p>
					</header>
					<ol className="pb-12 lg:pb-16">
						{[
							{
								token: "--gradient-accent",
								label: "Accent",
								spec: "linear-gradient(135deg, #A332FF 54%, #D633FF 100%)",
								source: "Figma · 4373:224 (Type=Accent)",
							},
							{
								token: "--gradient-accent-hover",
								label: "Accent · hover",
								spec: "linear-gradient(135deg, #8A36E2 54%, #B53DE3 100%)",
								source: "Figma · 6272:4325 (dev spec)",
							},
							{
								token: "--gradient-plus",
								label: "Plus (subscription)",
								spec: "linear-gradient(90deg, #9C38FF → #FFA858 — 9 stops)",
								source: "Figma · 6272:4267",
							},
						].map((g) => (
							<li
								key={g.token}
								className="grid grid-cols-[120px_1fr_auto] gap-6 items-center py-5 border-t border-[var(--color-fill-8)]"
							>
								<div
									className="aspect-[3/2] rounded-md ring-1 ring-[var(--color-fill-8)]"
									style={{ background: `var(${g.token})` }}
								/>
								<div>
									<p className="text-body-1-medium text-[var(--color-fill-1)]">
										{g.label}
									</p>
									<p className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] mt-1">
										<span className="text-[var(--color-fill-1)]">
											{g.token}
										</span>
									</p>
								</div>
								<dl className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 max-w-[420px]">
									<dt className="opacity-50">value</dt>
									<dd className="text-[var(--color-fill-1)] break-all">
										{g.spec}
									</dd>
									<dt className="opacity-50">source</dt>
									<dd>{g.source}</dd>
								</dl>
							</li>
						))}
					</ol>
				</section>
			</div>
		</main>
	),
};
