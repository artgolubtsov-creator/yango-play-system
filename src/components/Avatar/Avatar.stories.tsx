import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, type AvatarSize } from "./Avatar";

const SIZES: AvatarSize[] = [24, 32, 36, 40, 48, 60, 80, 124, 148];

const SAMPLES = [
	"https://picsum.photos/seed/yp-1/240/240",
	"https://picsum.photos/seed/yp-2/240/240",
	"https://picsum.photos/seed/yp-3/240/240",
	"https://picsum.photos/seed/yp-4/240/240",
	"https://picsum.photos/seed/yp-5/240/240",
];

const meta: Meta<typeof Avatar> = {
	title: "Primitives/Avatar",
	component: Avatar,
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
							Avatar
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">sizes</dt>
							<dd className="text-[var(--color-fill-1)]">
								{SIZES.join(" · ")}
							</dd>
							<dt className="opacity-50">v1 scope</dt>
							<dd>sizes + image only</dd>
							<dt className="opacity-50">deferred</dt>
							<dd>plus badge · child · lock · pin · bears · points</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 4387:1733</dd>
						</dl>
					</div>
				</header>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">Sizes</h2>
					<div className="flex items-end flex-wrap gap-x-6 gap-y-8">
						{SIZES.map((s, i) => (
							<div key={s} className="flex flex-col items-center gap-3">
								<Avatar
									size={s}
									src={SAMPLES[i % SAMPLES.length]}
									alt={`Sample ${i + 1}`}
								/>
								<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
									{s}px
								</span>
							</div>
						))}
					</div>
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">Empty (no src)</h2>
					<div className="flex items-end flex-wrap gap-x-6 gap-y-8">
						{[24, 48, 80, 148].map((s) => (
							<div key={s} className="flex flex-col items-center gap-3">
								<Avatar size={s as AvatarSize} alt="" />
								<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
									{s}px
								</span>
							</div>
						))}
					</div>
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">
						Stack (overlap example)
					</h2>
					<div className="flex">
						{SAMPLES.map((src, i) => (
							<div key={src} style={{ marginInlineStart: i === 0 ? 0 : -16 }}>
								<Avatar
									size={48}
									src={src}
									alt={`Member ${i + 1}`}
									style={{
										boxShadow: "0 0 0 2px var(--color-surface-1)",
									}}
								/>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	),
};

export const Playground: StoryObj<typeof Avatar> = {
	args: { size: 48, src: SAMPLES[0], alt: "Yango Play user" },
	argTypes: { size: { control: "select", options: SIZES } },
};
