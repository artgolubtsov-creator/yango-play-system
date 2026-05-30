import type { Meta, StoryObj } from "@storybook/react-vite";
import { Top10Digit } from "./Top10Digit";

const meta: Meta<typeof Top10Digit> = {
	title: "Primitives/Top10Digit",
	component: Top10Digit,
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Library: StoryObj = {
	render: () => (
		<main
			style={{
				background: "#0a0612",
				minHeight: "100vh",
				color: "#fff",
				padding: "48px 60px",
				display: "grid",
				gap: 48,
			}}
		>
			<header>
				<h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Top10Digit</h1>
				<p
					style={{
						margin: "8px 0 0",
						color: "rgb(255 255 255 / 0.5)",
						fontSize: 15,
						maxWidth: "60ch",
					}}
				>
					Kinetic numeric glyphs from the Yango display set. Figma 3:5137
					(atlas) + 4:5248 (reference).
				</p>
			</header>

			<section style={{ display: "grid", gap: 16 }}>
				<h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
					Wide · all digits
				</h2>
				<div
					style={{
						display: "flex",
						alignItems: "flex-end",
						gap: 16,
						flexWrap: "wrap",
					}}
				>
					{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
						<Top10Digit key={`wide-${d}`} value={d} type="wide" height={140} />
					))}
				</div>
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				<h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
					Condensed · all digits
				</h2>
				<div
					style={{
						display: "flex",
						alignItems: "flex-end",
						gap: 16,
						flexWrap: "wrap",
					}}
				>
					{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
						<Top10Digit key={`cond-${d}`} value={d} type="condensed" height={140} />
					))}
				</div>
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				<h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Tones</h2>
				<div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
					<Top10Digit value={3} height={160} tone="purple" />
					<Top10Digit value={3} height={160} tone="white" />
					<Top10Digit value={3} height={160} tone="ghost" />
				</div>
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				<h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
					Multi-digit (matches reference 4:5248)
				</h2>
				<div style={{ display: "flex", alignItems: "flex-end", gap: 32 }}>
					<Top10Digit value={10} type="wide" height={200} />
					<Top10Digit value={30} type="wide" height={200} />
					<Top10Digit value={100} type="condensed" height={200} />
				</div>
			</section>
		</main>
	),
};

export const Reference: StoryObj = {
	name: "Figma 4:5248 (the “30”)",
	render: () => (
		<div
			style={{
				background: "#0a0612",
				minHeight: "100vh",
				display: "grid",
				placeItems: "center",
			}}
		>
			<Top10Digit value={30} type="wide" height={260} />
		</div>
	),
};
