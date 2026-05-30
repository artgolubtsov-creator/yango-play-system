import type { Meta, StoryObj } from "@storybook/react-vite";

type FamilyName = "Yango Text" | "Yango Group Headline";

type Specimen = {
	token: string;
	label: string;
	size: number;
	lineHeight: number;
	letterSpacing?: number;
	weight: number;
	weightLabel: "Regular" | "Medium" | "Semibold" | "Bold" | "ExtraBold";
	file: string;
	className: string;
	family?: FamilyName;
	arabicLineHeight?: number;
};

type Family = {
	name: string;
	hint: string;
	specimens: Specimen[];
};

const FILES = {
	400: "YangoText_Rg",
	500: "YangoText_Md",
	700: "YangoText_Bd",
	750: "Yango_Group_Headline-VF",
	800: "YangoText_XBd",
} as const;

const WEIGHT_LABELS: Record<number, Specimen["weightLabel"]> = {
	400: "Regular",
	500: "Medium",
	700: "Semibold",
	750: "ExtraBold",
	800: "Bold",
};

const make = (
	token: string,
	className: string,
	label: string,
	size: number,
	lineHeight: number,
	weight: 400 | 500 | 700 | 750 | 800,
	letterSpacing?: number,
	extras?: { family?: FamilyName; arabicLineHeight?: number },
): Specimen => ({
	token,
	className,
	label,
	size,
	lineHeight,
	letterSpacing,
	weight,
	weightLabel: WEIGHT_LABELS[weight],
	file: FILES[weight],
	family: extras?.family,
	arabicLineHeight: extras?.arabicLineHeight,
});

const display: FamilyName = "Yango Group Headline";
const ar = (lh: number) => ({ family: display, arabicLineHeight: lh });

const families: Family[] = [
	{
		name: "Display",
		hint: "Yango Group Headline (variable, ExtraBold 750). Display-шрифт для заголовков лендингов и hero-секций. Latin lh=size, Arabic lh ×1.12.",
		specimens: [
			make(
				"Display XXXL",
				"text-display-xxxl",
				"Display XXXL",
				56,
				56,
				750,
				0,
				ar(62.72),
			),
			make(
				"Display XXL",
				"text-display-xxl",
				"Display XXL",
				48,
				48,
				750,
				0,
				ar(53.76),
			),
			make(
				"Display XL",
				"text-display-xl",
				"Display XL",
				40,
				40,
				750,
				0,
				ar(44.8),
			),
			make(
				"Display L",
				"text-display-l",
				"Display L",
				32,
				32,
				750,
				0,
				ar(35.84),
			),
			make(
				"Display M",
				"text-display-m",
				"Display M",
				28,
				28,
				750,
				0,
				ar(31.36),
			),
			make(
				"Display S",
				"text-display-s",
				"Display S",
				24,
				24,
				750,
				0.36,
				ar(26.88),
			),
		],
	},
	{
		name: "Promo",
		hint: "Yango Text. Display-уровни. Только Bold. Узкий letter-spacing для крупных заголовков.",
		specimens: [
			make(
				"Promo 1 Bold",
				"text-promo-1-bold",
				"Promo 1 Bold",
				62,
				72,
				800,
				-1.24,
			),
			make(
				"Promo 2 Bold",
				"text-promo-2-bold",
				"Promo 2 Bold",
				48,
				54,
				800,
				-0.96,
			),
			make(
				"Promo 3 Bold",
				"text-promo-3-bold",
				"Promo 3 Bold",
				40,
				48,
				800,
				-0.4,
			),
		],
	},
	{
		name: "Title 1",
		hint: "36/42 · letter-spacing −0.36",
		specimens: [
			make(
				"Title 1 Bold",
				"text-title-1-bold",
				"Title 1 Bold",
				36,
				42,
				800,
				-0.36,
			),
			make(
				"Title 1 Semibold",
				"text-title-1-semibold",
				"Title 1 Semibold",
				36,
				42,
				700,
				-0.36,
			),
			make(
				"Title 1 Medium",
				"text-title-1-medium",
				"Title 1 Medium",
				36,
				42,
				500,
				-0.36,
			),
		],
	},
	{
		name: "Title 2",
		hint: "32 / 40",
		specimens: [
			make("Title 2 Bold", "text-title-2-bold", "Title 2 Bold", 32, 40, 800),
			make(
				"Title 2 Semibold",
				"text-title-2-semibold",
				"Title 2 Semibold",
				32,
				40,
				700,
			),
			make(
				"Title 2 Medium",
				"text-title-2-medium",
				"Title 2 Medium",
				32,
				40,
				500,
			),
		],
	},
	{
		name: "Title 3",
		hint: "28 / 32",
		specimens: [
			make("Title 3 Bold", "text-title-3-bold", "Title 3 Bold", 28, 32, 800),
			make(
				"Title 3 Semibold",
				"text-title-3-semibold",
				"Title 3 Semibold",
				28,
				32,
				700,
			),
			make(
				"Title 3 Medium",
				"text-title-3-medium",
				"Title 3 Medium",
				28,
				32,
				500,
			),
		],
	},
	{
		name: "Title 4",
		hint: "24 / 32 · единственная Title-группа с Regular",
		specimens: [
			make("Title 4 Bold", "text-title-4-bold", "Title 4 Bold", 24, 32, 800),
			make(
				"Title 4 Semibold",
				"text-title-4-semibold",
				"Title 4 Semibold",
				24,
				32,
				700,
			),
			make(
				"Title 4 Medium",
				"text-title-4-medium",
				"Title 4 Medium",
				24,
				32,
				500,
			),
			make(
				"Title 4 Regular",
				"text-title-4-regular",
				"Title 4 Regular",
				24,
				32,
				400,
			),
		],
	},
	{
		name: "Headline 1",
		hint: "22 / 32",
		specimens: [
			make(
				"Headline 1 Bold",
				"text-headline-1-bold",
				"Headline 1 Bold",
				22,
				32,
				800,
			),
			make(
				"Headline 1 Semibold",
				"text-headline-1-semibold",
				"Headline 1 Semibold",
				22,
				32,
				700,
			),
			make(
				"Headline 1 Medium",
				"text-headline-1-medium",
				"Headline 1 Medium",
				22,
				32,
				500,
			),
			make(
				"Headline 1 Regular",
				"text-headline-1-regular",
				"Headline 1 Regular",
				22,
				32,
				400,
			),
		],
	},
	{
		name: "Lead 1",
		hint: "20 / 24",
		specimens: [
			make("Lead 1 Bold", "text-lead-1-bold", "Lead 1 Bold", 20, 24, 800),
			make(
				"Lead 1 Semibold",
				"text-lead-1-semibold",
				"Lead 1 Semibold",
				20,
				24,
				700,
			),
			make("Lead 1 Medium", "text-lead-1-medium", "Lead 1 Medium", 20, 24, 500),
			make(
				"Lead 1 Regular",
				"text-lead-1-regular",
				"Lead 1 Regular",
				20,
				24,
				400,
			),
		],
	},
	{
		name: "Lead 2",
		hint: "18 / 22",
		specimens: [
			make("Lead 2 Bold", "text-lead-2-bold", "Lead 2 Bold", 18, 22, 800),
			make(
				"Lead 2 Semibold",
				"text-lead-2-semibold",
				"Lead 2 Semibold",
				18,
				22,
				700,
			),
			make("Lead 2 Medium", "text-lead-2-medium", "Lead 2 Medium", 18, 22, 500),
			make(
				"Lead 2 Regular",
				"text-lead-2-regular",
				"Lead 2 Regular",
				18,
				22,
				400,
			),
		],
	},
	{
		name: "Lead 3",
		hint: "16 / 20",
		specimens: [
			make("Lead 3 Bold", "text-lead-3-bold", "Lead 3 Bold", 16, 20, 800),
			make(
				"Lead 3 Semibold",
				"text-lead-3-semibold",
				"Lead 3 Semibold",
				16,
				20,
				700,
			),
			make("Lead 3 Medium", "text-lead-3-medium", "Lead 3 Medium", 16, 20, 500),
			make(
				"Lead 3 Regular",
				"text-lead-3-regular",
				"Lead 3 Regular",
				16,
				20,
				400,
			),
		],
	},
	{
		name: "Body 1",
		hint: "18 / 28 · абзацный текст с просторным leading",
		specimens: [
			make("Body 1 Medium", "text-body-1-medium", "Body 1 Medium", 18, 28, 500),
			make(
				"Body 1 Regular",
				"text-body-1-regular",
				"Body 1 Regular",
				18,
				28,
				400,
			),
		],
	},
	{
		name: "Body 2",
		hint: "15 / 18",
		specimens: [
			make(
				"Body 2 Semibold",
				"text-body-2-semibold",
				"Body 2 Semibold",
				15,
				18,
				700,
			),
			make("Body 2 Medium", "text-body-2-medium", "Body 2 Medium", 15, 18, 500),
			make(
				"Body 2 Regular",
				"text-body-2-regular",
				"Body 2 Regular",
				15,
				18,
				400,
			),
		],
	},
	{
		name: "Body 3",
		hint: "13 / 18",
		specimens: [
			make("Body 3 Medium", "text-body-3-medium", "Body 3 Medium", 13, 18, 500),
			make(
				"Body 3 Regular",
				"text-body-3-regular",
				"Body 3 Regular",
				13,
				18,
				400,
			),
		],
	},
	{
		name: "Caption 1",
		hint: "15 / 20 · в Figma Semibold помечен как «YS Text» — нормализован к Yango Text",
		specimens: [
			make(
				"Caption 1 Semibold",
				"text-caption-1-semibold",
				"Caption 1 Semibold",
				15,
				20,
				700,
			),
			make(
				"Caption 1 Medium",
				"text-caption-1-medium",
				"Caption 1 Medium",
				15,
				20,
				500,
			),
			make(
				"Caption 1 Regular",
				"text-caption-1-regular",
				"Caption 1 Regular",
				15,
				20,
				400,
			),
		],
	},
	{
		name: "Caption 2",
		hint: "13 / 16",
		specimens: [
			make(
				"Caption 2 Semibold",
				"text-caption-2-semibold",
				"Caption 2 Semibold",
				13,
				16,
				700,
			),
			make(
				"Caption 2 Medium",
				"text-caption-2-medium",
				"Caption 2 Medium",
				13,
				16,
				500,
			),
			make(
				"Caption 2 Regular",
				"text-caption-2-regular",
				"Caption 2 Regular",
				13,
				16,
				400,
			),
		],
	},
	{
		name: "Caption 3",
		hint: "11 / 14 · мелкий служебный",
		specimens: [
			make(
				"Caption 3 Semibold",
				"text-caption-3-semibold",
				"Caption 3 Semibold",
				11,
				14,
				700,
			),
			make(
				"Caption 3 Medium",
				"text-caption-3-medium",
				"Caption 3 Medium",
				11,
				14,
				500,
			),
			make(
				"Caption 3 Regular",
				"text-caption-3-regular",
				"Caption 3 Regular",
				11,
				14,
				400,
			),
		],
	},
];

const totalSpecimens = families.reduce((n, f) => n + f.specimens.length, 0);

function Meta({ s }: { s: Specimen }) {
	const ls =
		s.letterSpacing != null
			? `${s.letterSpacing > 0 ? "+" : ""}${s.letterSpacing}`
			: "0";
	return (
		<dl className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
			<dt className="opacity-50">token</dt>
			<dd className="text-[var(--color-fill-1)]">{s.className}</dd>
			{s.family && (
				<>
					<dt className="opacity-50">family</dt>
					<dd>{s.family}</dd>
				</>
			)}
			<dt className="opacity-50">size · lh · ls</dt>
			<dd>
				{s.size} / {s.lineHeight} / {ls}
			</dd>
			{s.arabicLineHeight && (
				<>
					<dt className="opacity-50">lh (ar)</dt>
					<dd>{s.arabicLineHeight}</dd>
				</>
			)}
			<dt className="opacity-50">weight</dt>
			<dd>
				{s.weight} · {s.weightLabel}
			</dd>
			<dt className="opacity-50">file</dt>
			<dd>{s.file}.ttf</dd>
		</dl>
	);
}

function FamilyBlock({ f }: { f: Family }) {
	return (
		<section className="border-t border-[var(--color-fill-8)]">
			<header className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 py-8 lg:py-10">
				<h2 className="text-[var(--color-fill-1)] text-title-3-semibold">
					{f.name}
				</h2>
				<p className="text-body-2-regular text-[var(--color-fill-5)] max-w-[40ch]">
					{f.hint}
				</p>
			</header>

			<ol className="pb-12 lg:pb-16">
				{f.specimens.map((s) => (
					<li
						key={s.token}
						className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 lg:gap-12 py-7 lg:py-10 border-t border-[var(--color-fill-8)]/60"
					>
						<p
							className={`${s.className} text-[var(--color-fill-1)] text-balance`}
						>
							{s.label}
						</p>
						<div className="lg:pt-3">
							<Meta s={s} />
						</div>
					</li>
				))}
			</ol>
		</section>
	);
}

const meta: Meta = {
	title: "Foundations/Typography",
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"Полная типографическая шкала Yango Play, выгружена 1:1 из Figma («🦄 Платформа / Веб», нода 4235:130). Семейство — Yango Text. Заголовочный шрифт пока не подключён.",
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
							Typography
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">families</dt>
							<dd className="text-[var(--color-fill-1)]">
								Yango Group Headline · Yango Text
							</dd>
							<dt className="opacity-50">styles</dt>
							<dd>{totalSpecimens}</dd>
							<dt className="opacity-50">weights</dt>
							<dd>400 · 500 · 700 · 750 · 800</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 4235:130 · 160:454</dd>
						</dl>
					</div>
				</header>

				{families.map((f) => (
					<FamilyBlock key={f.name} f={f} />
				))}
			</div>
		</main>
	),
};
