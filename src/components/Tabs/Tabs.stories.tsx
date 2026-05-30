import type { Meta, StoryObj } from "@storybook/react-vite";
import { type TabItem, Tabs } from "./Tabs";

const ITEMS: TabItem[] = [
	{ href: "/", label: "Home", active: true },
	{ href: "/crunchyroll", label: "Crunchyroll" },
	{ href: "/collection", label: "My Collection" },
	{ href: "/live", label: "Live TV" },
	{ href: "/music", label: "Music" },
	{ href: "/yasmina", label: "Yasmina" },
	{ href: "/games", label: "Games" },
];

const meta: Meta<typeof Tabs> = {
	title: "Primitives/Tabs",
	component: Tabs,
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Library: StoryObj = {
	render: () => (
		<main className="min-h-screen bg-[#0a0612] text-[var(--color-fill-1)]">
			<div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-16 lg:py-24">
				<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 pb-12">
					<div>
						<p className="font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-[var(--color-fill-5)] mb-6">
							Yango Play · Primitives
						</p>
						<h1 className="text-display-xxxl text-white">Tabs</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">desktop</dt>
							<dd className="text-white">h=48 · font 18/22 · gap 32</dd>
							<dt className="opacity-50">touch</dt>
							<dd>h=34 · font 15/18 · gap 16</dd>
							<dt className="opacity-50">active</dt>
							<dd>weight 800 · purple underline</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 1:4114</dd>
						</dl>
					</div>
				</header>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold text-white mb-8">Desktop</h2>
					<Tabs items={ITEMS} size="desktop" />
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold text-white mb-8">Touch</h2>
					<Tabs items={ITEMS.slice(0, 5)} size="touch" />
				</section>
			</div>
		</main>
	),
};

export const Playground: StoryObj<typeof Tabs> = {
	args: { items: ITEMS, size: "desktop" },
	argTypes: { size: { control: "radio", options: ["desktop", "touch"] } },
};
