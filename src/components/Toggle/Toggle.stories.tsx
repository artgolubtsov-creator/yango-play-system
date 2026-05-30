import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Toggle, type ToggleSize } from "./Toggle";

function Controlled({
	size,
	label,
	defaultChecked = false,
	disabled,
}: {
	size?: ToggleSize;
	label?: string;
	defaultChecked?: boolean;
	disabled?: boolean;
}) {
	const [on, setOn] = useState(defaultChecked);
	return (
		<Toggle
			size={size}
			label={label}
			checked={on}
			disabled={disabled}
			onChange={(e) => setOn(e.target.checked)}
		/>
	);
}

const meta: Meta<typeof Toggle> = {
	title: "Primitives/Toggle",
	component: Toggle,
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
							Toggle
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">sizes</dt>
							<dd className="text-[var(--color-fill-1)]">medium · small</dd>
							<dt className="opacity-50">medium</dt>
							<dd>56 × 32 · knob 28 · travel 24</dd>
							<dt className="opacity-50">small</dt>
							<dd>46 × 28 · knob 24 · travel 18</dd>
							<dt className="opacity-50">on color</dt>
							<dd>--color-accent-primary</dd>
							<dt className="opacity-50">RTL</dt>
							<dd>knob travels start→end</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 6309:3553</dd>
						</dl>
					</div>
				</header>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">Sizes × states</h2>
					<div className="grid grid-cols-[120px_1fr] gap-y-6 gap-x-8 items-center max-w-[600px]">
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							medium · off
						</span>
						<Controlled size="medium" />
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							medium · on
						</span>
						<Controlled size="medium" defaultChecked />
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							small · off
						</span>
						<Controlled size="small" />
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							small · on
						</span>
						<Controlled size="small" defaultChecked />
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							disabled · off
						</span>
						<Controlled disabled />
						<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
							disabled · on
						</span>
						<Controlled disabled defaultChecked />
					</div>
				</section>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<h2 className="text-title-3-semibold mb-8">With label</h2>
					<div className="flex flex-col gap-4">
						<Controlled label="Автовоспроизведение" defaultChecked />
						<Controlled label="Субтитры" />
						<Controlled label="Уведомления о новых сериях" defaultChecked />
						<Controlled size="small" label="Тёмная тема (small)" />
					</div>
				</section>
			</div>
		</main>
	),
};

export const Playground: StoryObj = {
	render: () => <Controlled label="Toggle me" defaultChecked />,
};
