import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../Icon/Icon";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
	title: "Primitives/Badge",
	component: Badge,
	parameters: { layout: "fullscreen" },
};
export default meta;

const Row = ({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) => (
	<div
		style={{
			display: "grid",
			gridTemplateColumns: "180px 1fr",
			alignItems: "center",
			gap: 24,
		}}
	>
		<span
			style={{
				fontFamily: "var(--font-sans)",
				fontSize: 13,
				color: "rgb(255 255 255 / 0.5)",
			}}
		>
			{label}
		</span>
		<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>{children}</div>
	</div>
);

// Leading glyph for the tag-tone slot — Figma "Молния" (icons.generated.ts).
const Spark = <Icon name="lightning" size={10} />;

export const Library: StoryObj = {
	render: () => (
		<main
			style={{
				background:
					"radial-gradient(120% 80% at 30% 0%, #6a2a8e 0%, #1a0a2e 45%, #0a0612 100%)",
				minHeight: "100vh",
				color: "#fff",
				padding: "48px 60px",
				display: "grid",
				gap: 32,
			}}
		>
			<header>
				<h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Badge</h1>
				<p
					style={{
						margin: "8px 0 0",
						color: "rgb(255 255 255 / 0.7)",
						fontSize: 15,
					}}
				>
					Pill / tag labels. Figma 8:7679.
				</p>
			</header>

			<section style={{ display: "grid", gap: 16 }}>
				<Row label="Paywall · pill">
					<Badge tone="paywall">label</Badge>
					<Badge tone="paywall" leadingIcon={<Icon name="play" size={16} />}>
						15:23
					</Badge>
				</Row>
				<Row label="Accent · tag">
					<Badge tone="accent">Drama</Badge>
					<Badge tone="accent" leadingIcon={Spark}>
						Crunchyroll
					</Badge>
				</Row>
				<Row label="Secondary · tag">
					<Badge tone="secondary">HDR</Badge>
					<Badge tone="secondary" leadingIcon={Spark}>
						4K
					</Badge>
				</Row>
				<Row label="Primary · tag">
					<Badge tone="primary">Premium</Badge>
					<Badge tone="primary" leadingIcon={Spark}>
						Pro
					</Badge>
				</Row>
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				<Row label="On image (paywall use)">
					<div
						style={{
							width: 280,
							height: 160,
							borderRadius: 12,
							background:
								"linear-gradient(135deg, #2a1140 0%, #5a2a8e 60%, #1a0a2e 100%)",
							position: "relative",
						}}
					>
						<div style={{ position: "absolute", top: 12, left: 12 }}>
							<Badge tone="paywall" leadingIcon={<Icon name="play" size={16} />}>
								15:23
							</Badge>
						</div>
					</div>
				</Row>
			</section>
		</main>
	),
};

export const Playground: StoryObj = {
	render: () => (
		<div style={{ background: "#0a0612", minHeight: "100vh", padding: 60 }}>
			<Badge tone="paywall" leadingIcon={<Icon name="play" size={16} />}>
				12:34
			</Badge>
		</div>
	),
};
