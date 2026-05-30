import type { Meta, StoryObj } from "@storybook/react-vite";
import { useMemo, useState } from "react";
import { Icon, type IconName, icons } from "./Icon";

type Entry = {
	slug: IconName;
	ru: string;
	variants: string[];
};

const ALL: Entry[] = (
	Object.entries(icons) as [IconName, (typeof icons)[IconName]][]
)
	.map(([slug, def]) => ({
		slug,
		ru: def.ru,
		variants: Object.keys(def.variants),
	}))
	.sort((a, b) => a.slug.localeCompare(b.slug));

const variantPatternCounts = ALL.reduce<Record<string, number>>((acc, e) => {
	const key = e.variants.slice().sort().join("/");
	acc[key] = (acc[key] ?? 0) + 1;
	return acc;
}, {});

function Tile({ entry }: { entry: Entry }) {
	const variants = entry.variants;
	const showVariantStrip = variants.length > 1;
	return (
		<li className="flex flex-col gap-3 p-5 border border-[var(--color-fill-8)] rounded-md hover:border-[var(--color-fill-6)] transition-colors">
			<div className="flex items-baseline justify-between gap-2 min-h-12">
				<Icon name={entry.slug} size={32} />
				{showVariantStrip ? (
					<div className="flex items-center gap-2">
						{variants.map((v) => (
							<div
								key={v}
								className="flex flex-col items-center gap-1"
								title={`variant: ${v}`}
							>
								{/* @ts-expect-error — variant key is dynamic per icon, narrowing skipped here */}
								<Icon name={entry.slug} variant={v} size={20} />
								<span className="font-mono text-[9px] text-[var(--color-fill-5)] leading-none">
									{v}
								</span>
							</div>
						))}
					</div>
				) : null}
			</div>
			<div className="grid gap-0.5 mt-auto">
				<p className="text-body-2-semibold text-[var(--color-fill-1)] leading-tight">
					{entry.slug}
				</p>
				<p className="font-mono text-[10px] text-[var(--color-fill-5)] leading-tight">
					{entry.ru}
				</p>
			</div>
		</li>
	);
}

function Library() {
	const [q, setQ] = useState("");
	const [filter, setFilter] = useState<"all" | "fill-outline" | "rtl" | "alt">(
		"all",
	);
	const filtered = useMemo(() => {
		const norm = q.trim().toLowerCase();
		return ALL.filter((e) => {
			if (filter === "fill-outline" && !e.variants.includes("fill"))
				return false;
			if (filter === "rtl" && !e.variants.includes("rtl")) return false;
			if (
				filter === "alt" &&
				!e.variants.some((v) => v === "alt" || v.endsWith("-alt"))
			) {
				return false;
			}
			if (!norm) return true;
			return e.slug.includes(norm) || e.ru.toLowerCase().includes(norm);
		});
	}, [q, filter]);

	const filterButton = (key: typeof filter, label: string, count?: number) => (
		<button
			type="button"
			onClick={() => setFilter(key)}
			className={`px-3 py-1.5 rounded-md text-body-3-medium transition-colors ${
				filter === key
					? "bg-[var(--color-fill-1)] text-[var(--color-fill-inverted)]"
					: "text-[var(--color-fill-5)] hover:text-[var(--color-fill-1)]"
			}`}
		>
			{label}
			{count != null ? (
				<span className="ml-1.5 opacity-60">{count}</span>
			) : null}
		</button>
	);

	return (
		<main className="min-h-screen bg-[var(--color-surface-1)] text-[var(--color-fill-1)]">
			<div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-16 lg:py-24">
				<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 pb-12 lg:pb-16">
					<div>
						<p className="font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-[var(--color-fill-5)] mb-6">
							Yango Play · Foundations
						</p>
						<h1 className="text-display-xxxl text-[var(--color-fill-1)] text-balance">
							Icons
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">icons</dt>
							<dd className="text-[var(--color-fill-1)]">{ALL.length}</dd>
							<dt className="opacity-50">variants</dt>
							<dd>
								{Object.entries(variantPatternCounts)
									.map(([k, v]) => `${k} (${v})`)
									.join(" · ")}
							</dd>
							<dt className="opacity-50">canonical size</dt>
							<dd>24px (CSS-scalable)</dd>
							<dt className="opacity-50">color</dt>
							<dd>currentColor</dd>
							<dt className="opacity-50">regen</dt>
							<dd>pnpm icons</dd>
						</dl>
					</div>
				</header>

				<div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-[var(--color-fill-8)]">
					<input
						type="search"
						value={q}
						onChange={(e) => setQ(e.target.value)}
						placeholder="search by slug or russian name…"
						className="flex-1 min-w-[220px] px-4 py-2.5 bg-[var(--color-fill-9)] text-[var(--color-fill-1)] rounded-md text-body-2-regular outline-none focus:bg-[var(--color-fill-8)] transition-colors placeholder:text-[var(--color-fill-5)]"
					/>
					<div className="flex items-center gap-1">
						{filterButton("all", "all", ALL.length)}
						{filterButton(
							"fill-outline",
							"fill+outline",
							variantPatternCounts["fill/outline"] ?? 0,
						)}
						{filterButton("rtl", "rtl", variantPatternCounts["ltr/rtl"] ?? 0)}
						{filterButton(
							"alt",
							"alt",
							ALL.filter((e) =>
								e.variants.some((v) => v === "alt" || v.endsWith("-alt")),
							).length,
						)}
					</div>
				</div>

				<ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
					{filtered.map((e) => (
						<Tile key={e.slug} entry={e} />
					))}
				</ul>

				{filtered.length === 0 ? (
					<p className="text-body-1-regular text-[var(--color-fill-5)] py-12 text-center">
						No icons match “{q}”.
					</p>
				) : null}
			</div>
		</main>
	);
}

const meta: Meta<typeof Icon> = {
	title: "Foundations/Icons",
	component: Icon,
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					'Иконки Yango Play (101 шт). Канонический размер 24px, остальные масштабируются через CSS. Цвет наследуется из `currentColor`. Импортируется как `<Icon name="home" size={32} variant="outline" />`.',
			},
		},
	},
};
export default meta;

export const Library_: StoryObj = {
	name: "Library",
	render: () => <Library />,
};

export const Single: StoryObj<typeof Icon> = {
	args: { name: "home", size: 48 },
	argTypes: {
		name: { control: "select", options: ALL.map((e) => e.slug) },
		size: { control: { type: "range", min: 12, max: 96, step: 2 } },
	},
};
