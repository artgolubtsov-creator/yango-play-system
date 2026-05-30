import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, type ButtonSize, type ButtonType } from "./Button";

const SIZES: ButtonSize[] = [24, 32, 40, 44, 48, 52, 60];
const TYPES: ButtonType[] = [
	"accent",
	"primary",
	"secondary",
	"ghost",
	"ghost-secondary",
	"plus",
];

const meta: Meta<typeof Button> = {
	title: "Primitives/Button",
	component: Button,
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"Кнопки Yango Play. 7 размеров × 6 типов × loading/disabled. Hover: scale(1.05) + 0.2s ease. Accent меняет градиент, остальные — overlay 8% black. Источник: Figma node 4373:224.",
			},
		},
	},
};
export default meta;

function Section({
	title,
	hint,
	children,
}: {
	title: string;
	hint?: string;
	children: React.ReactNode;
}) {
	return (
		<section className="border-t border-[var(--color-fill-8)]">
			<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 py-8">
				<h2 className="text-title-3-semibold text-[var(--color-fill-1)]">
					{title}
				</h2>
				{hint ? (
					<p className="text-body-2-regular text-[var(--color-fill-5)] max-w-[40ch]">
						{hint}
					</p>
				) : null}
			</header>
			<div className="pb-12">{children}</div>
		</section>
	);
}

function Row({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div className="grid grid-cols-[100px_1fr] gap-6 items-center py-3 border-t border-[var(--color-fill-8)]/60">
			<span className="font-mono text-[11px] text-[var(--color-fill-5)]">
				{label}
			</span>
			<div className="flex flex-wrap items-center gap-3">{children}</div>
		</div>
	);
}

export const Library: StoryObj = {
	render: () => (
		<main className="min-h-screen bg-[var(--color-surface-1)] text-[var(--color-fill-1)]">
			<div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-16 lg:py-24">
				<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 pb-12 lg:pb-16">
					<div>
						<p className="font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-[var(--color-fill-5)] mb-6">
							Yango Play · Primitives
						</p>
						<h1 className="text-display-xxxl text-[var(--color-fill-1)] text-balance">
							Button
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">sizes</dt>
							<dd className="text-[var(--color-fill-1)]">
								{SIZES.join(" · ")}
							</dd>
							<dt className="opacity-50">types</dt>
							<dd>{TYPES.length}</dd>
							<dt className="opacity-50">hover</dt>
							<dd>scale(1.05) · 0.2s ease</dd>
							<dt className="opacity-50">active</dt>
							<dd>scale(0.97)</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 4373:224</dd>
						</dl>
					</div>
				</header>

				<Section
					title="Types"
					hint="Все шесть типов в дефолтном размере 44. Plus — единственный с многостоп-градиентом, используется для transactional CTAs (подписка, чекаут)."
				>
					<Row label="default">
						{TYPES.map((t) => (
							<Button key={t} type={t}>
								{labelFor(t)}
							</Button>
						))}
					</Row>
					<Row label="loading">
						{TYPES.map((t) => (
							<Button key={t} type={t} loading>
								{labelFor(t)}
							</Button>
						))}
					</Row>
					<Row label="disabled">
						{TYPES.map((t) => (
							<Button key={t} type={t} disabled>
								{labelFor(t)}
							</Button>
						))}
					</Row>
				</Section>

				<Section
					title="Sizes"
					hint="Семь размеров с пиксель-фиттед метриками из Figma. Pill-shape (radius 100) на всех."
				>
					{SIZES.map((s) => (
						<Row key={s} label={`${s}px`}>
							{TYPES.map((t) => (
								<Button key={t} type={t} size={s}>
									{labelFor(t)}
								</Button>
							))}
						</Row>
					))}
				</Section>

				<Section
					title="With icons"
					hint="Leading / trailing / icon-only варианты. Размер иконки автоматически масштабируется по высоте кнопки."
				>
					{SIZES.map((s) => (
						<Row key={s} label={`${s}px`}>
							<Button size={s} type="accent" leadingIcon="play">
								Watch
							</Button>
							<Button size={s} type="primary" trailingIcon="arrow-forward">
								Next
							</Button>
							<Button size={s} type="secondary" leadingIcon="bookmark">
								Save
							</Button>
							<Button
								size={s}
								type="ghost"
								iconOnly="settings"
								aria-label="Settings"
							/>
							<Button size={s} type="plus" leadingIcon="gift">
								Subscription
							</Button>
						</Row>
					))}
				</Section>
			</div>
		</main>
	),
};

function labelFor(type: ButtonType): string {
	switch (type) {
		case "accent":
			return "Watch";
		case "primary":
			return "Continue";
		case "secondary":
			return "Save";
		case "ghost":
			return "Cancel";
		case "ghost-secondary":
			return "Skip";
		case "plus":
			return "Subscription";
	}
}

export const Playground: StoryObj<typeof Button> = {
	args: {
		type: "accent",
		size: 44,
		children: "Button",
		loading: false,
		disabled: false,
	},
	argTypes: {
		type: { control: "select", options: TYPES },
		size: { control: "select", options: SIZES },
		leadingIcon: { control: "text" },
		trailingIcon: { control: "text" },
		iconOnly: { control: "text" },
	},
	render: (args) => (
		<div style={{ padding: 32 }}>
			<Button {...args} />
		</div>
	),
};
