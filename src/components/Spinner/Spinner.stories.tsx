import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner, type SpinnerColor, type SpinnerSize } from "./Spinner";

const SIZES: SpinnerSize[] = [16, 24, 32, 40];
const COLORS: SpinnerColor[] = ["accent", "white", "black"];

const meta: Meta<typeof Spinner> = {
	title: "Primitives/Spinner",
	component: Spinner,
	parameters: { layout: "fullscreen" },
};
export default meta;

function bgFor(c: SpinnerColor) {
	if (c === "white") return "#1a1a1a";
	if (c === "black") return "#f5f5f5";
	return "var(--color-surface-1)";
}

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
							Spinner
						</h1>
					</div>
					<div className="lg:pt-3">
						<dl className="font-mono text-[11px] leading-[18px] text-[var(--color-fill-5)] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5">
							<dt className="opacity-50">sizes</dt>
							<dd className="text-[var(--color-fill-1)]">
								{SIZES.join(" · ")}px
							</dd>
							<dt className="opacity-50">colors</dt>
							<dd>accent · white · black</dd>
							<dt className="opacity-50">stroke</dt>
							<dd>4px (constant — does not scale)</dd>
							<dt className="opacity-50">arc</dt>
							<dd>solid 44% · fade 46% · gap 10%</dd>
							<dt className="opacity-50">animation</dt>
							<dd>0.8s linear infinite</dd>
							<dt className="opacity-50">source</dt>
							<dd>Figma · 4371:72</dd>
						</dl>
					</div>
				</header>

				<section className="border-t border-[var(--color-fill-8)] py-10">
					<p className="font-mono text-[11px] leading-[16px] text-[var(--color-fill-5)] max-w-[60ch] mb-8">
						Variant <code>accent</code> uses <code>--color-accent-primary</code>{" "}
						(#A332FF). Figma calls this same variant "Orange" (legacy name from
						when Yango branding was orange) — renamed here for clarity.
					</p>
					<div className="grid grid-cols-3 gap-4">
						{COLORS.map((c) => (
							<div
								key={c}
								className="rounded-md p-10 grid place-items-center"
								style={{ background: bgFor(c) }}
							>
								<div className="flex items-end gap-8">
									{SIZES.map((s) => (
										<div key={s} className="flex flex-col items-center gap-3">
											<Spinner size={s} color={c} />
											<span
												className="font-mono text-[10px]"
												style={{
													color:
														c === "white"
															? "rgba(255,255,255,0.6)"
															: "rgba(0,0,0,0.5)",
												}}
											>
												{s}px
											</span>
										</div>
									))}
									<div
										className="self-center font-mono text-[11px] uppercase tracking-[0.08em] ml-4"
										style={{
											color:
												c === "white"
													? "rgba(255,255,255,0.6)"
													: "rgba(0,0,0,0.5)",
										}}
									>
										{c}
									</div>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	),
};

export const Playground: StoryObj<typeof Spinner> = {
	args: { size: 32, color: "accent", label: "Loading" },
	argTypes: {
		size: { control: "select", options: SIZES },
		color: { control: "select", options: COLORS },
	},
};
