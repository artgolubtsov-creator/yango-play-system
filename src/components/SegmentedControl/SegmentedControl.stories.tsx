import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SegmentedControl, type SegmentedItem } from "./SegmentedControl";

const ITEMS: SegmentedItem[] = [
	{ value: "movies", label: "Кино" },
	{ value: "series", label: "Сериалы" },
	{ value: "kids", label: "Детям" },
	{ value: "sports", label: "Спорт" },
	{ value: "music", label: "Музыка" },
];

function Controlled({
	items,
	initial,
}: {
	items: SegmentedItem[];
	initial: string;
}) {
	const [value, setValue] = useState(initial);
	return (
		<SegmentedControl
			items={items}
			value={value}
			onChange={setValue}
			aria-label="Demo segmented control"
		/>
	);
}

const meta: Meta<typeof SegmentedControl> = {
	title: "Primitives/SegmentedControl",
	component: SegmentedControl,
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Library: StoryObj = {
	render: () => (
		<main className="min-h-screen bg-[var(--color-surface-1)] text-[var(--color-fill-1)]">
			<div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-16 lg:py-24">
				<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 pb-12">
					<div>
						<p className="font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-[var(--color-fill-5)] mb-6">
							Yango Play · Primitives
						</p>
						<h1 className="text-display-xxxl text-[var(--color-fill-1)]">
							SegmentedControl
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">height</dt>
							<dd className="text-[var(--color-fill-1)]">40px</dd>
							<dt className="opacity-50">radius</dt>
							<dd>8px</dd>
							<dt className="opacity-50">gap</dt>
							<dd>8px</dd>
							<dt className="opacity-50">font</dt>
							<dd>15/20 · 700 active / 500 inactive</dd>
							<dt className="opacity-50">a11y</dt>
							<dd>role=tablist · ←→ navigation</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 6234:3570</dd>
							<dt className="opacity-50">sibling</dt>
							<dd>Tabs (link-style with underline)</dd>
						</dl>
					</div>
				</header>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">Default (5 items)</h2>
					<Controlled items={ITEMS} initial="movies" />
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">2 items</h2>
					<Controlled
						items={[
							{ value: "now", label: "Сейчас" },
							{ value: "later", label: "Позже" },
						]}
						initial="now"
					/>
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">With disabled</h2>
					<Controlled
						items={[
							{ value: "free", label: "Бесплатно" },
							{ value: "premium", label: "Premium" },
							{ value: "soon", label: "Скоро", disabled: true },
						]}
						initial="free"
					/>
				</section>
			</div>
		</main>
	),
};

export const Playground: StoryObj = {
	render: () => <Controlled items={ITEMS} initial="series" />,
};
