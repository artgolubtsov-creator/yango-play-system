import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties, ReactNode } from "react";
import { Toast } from "./Toast";
import { ToastViewport } from "./ToastViewport";
import { toast } from "./toastStore";

const HERO_BG: CSSProperties = {
	background:
		"radial-gradient(120% 80% at 30% 0%, #6a2a8e 0%, #1a0a2e 45%, #0a0612 100%)",
	minHeight: "100vh",
	color: "#fff",
	padding: "48px 60px",
};

const meta: Meta<typeof Toast> = {
	title: "Primitives/Toast",
	component: Toast,
	parameters: { layout: "fullscreen" },
};
export default meta;

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
	<div
		style={{
			display: "grid",
			gridTemplateColumns: "240px 1fr 1fr",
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
		{children}
	</div>
);

const COVER = "https://picsum.photos/seed/yp-toast-cover/64/64";
const AVATAR = "https://picsum.photos/seed/yp-toast-yasmina/166/166";

export const Library: StoryObj = {
	render: () => (
		<main style={{ ...HERO_BG, display: "grid", gap: 32 }}>
			<header>
				<h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Toast</h1>
				<p
					style={{
						margin: "8px 0 0",
						color: "rgb(255 255 255 / 0.7)",
						fontSize: 15,
					}}
				>
					Pill notifications. Figma 10:9130.
				</p>
			</header>

			<section style={{ display: "grid", gap: 16 }}>
				<Row label="helper=none">
					<Toast message="Import failed. Try again in a moment" />
					<Toast
						message={
							<>
								Done! Your playlist's
								<br />
								in Collection
							</>
						}
						action={{}}
					/>
				</Row>

				<Row label="helper=icon">
					<Toast
						helper="icon"
						icon="repeat"
						message="On repeat — all of it"
					/>
					<Toast
						helper="icon"
						icon="warning"
						message="Something went wrong"
						action={{}}
					/>
				</Row>

				<Row label="helper=cover">
					<Toast
						helper="cover"
						cover={COVER}
						message="Downloaded. Play it offline from Collection"
						action={{}}
					/>
					<span />
				</Row>

				<Row label="helper=yasmina">
					<Toast
						helper="yasmina"
						avatar={AVATAR}
						message="Hey! I'm connected, playing your music"
						action={{}}
					/>
					<span />
				</Row>
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				<header>
					<h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>RTL</h2>
				</header>
				<div dir="rtl" style={{ display: "grid", gap: 16 }}>
					<Row label="helper=none">
						<Toast message="الاستيراد ما زبط. جرّب كمان شوي" />
						<Toast message="في شي خرب" action={{}} />
					</Row>
					<Row label="helper=icon">
						<Toast
							helper="icon"
							icon="repeat"
							message="شغّال عالإعادة — الكل"
						/>
						<Toast
							helper="icon"
							icon="warning"
							message="في شي خرب"
							action={{}}
						/>
					</Row>
					<Row label="helper=cover">
						<Toast
							helper="cover"
							cover={COVER}
							message='نزلت خلاص. شغّلها من "المجموعة" حتى لو أوفلاين'
							action={{}}
						/>
						<span />
					</Row>
					<Row label="helper=yasmina">
						<Toast
							helper="yasmina"
							avatar={AVATAR}
							message="هاي! أنا شغّال وبشغّلك الموسيقى"
							action={{}}
						/>
						<span />
					</Row>
				</div>
			</section>
		</main>
	),
};

/**
 * Live demo — drives the imperative `toast()` API and renders the
 * `ToastViewport` so you can see the entry/exit animation from the top.
 */
export const Live: StoryObj = {
	name: "Live (animated)",
	render: () => (
		<>
			<ToastViewport position="top-center" />
			<main style={{ ...HERO_BG, display: "grid", gap: 24 }}>
				<header>
					<h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
						Toast — animated stack
					</h1>
					<p
						style={{
							margin: "8px 0 0",
							color: "rgb(255 255 255 / 0.7)",
							fontSize: 15,
						}}
					>
						Click any button to fire a toast. Stack auto-dismisses after 4s,
						pauses on hover.
					</p>
				</header>

				<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
					<DemoButton
						onClick={() =>
							toast({ message: "Import failed. Try again in a moment" })
						}
					>
						Plain text
					</DemoButton>
					<DemoButton
						onClick={() =>
							toast({
								message: "Done! Your playlist's in Collection",
								action: {},
							})
						}
					>
						With action
					</DemoButton>
					<DemoButton
						onClick={() =>
							toast({
								helper: "icon",
								icon: "repeat",
								message: "On repeat — all of it",
							})
						}
					>
						Icon
					</DemoButton>
					<DemoButton
						onClick={() =>
							toast({
								helper: "icon",
								icon: "warning",
								message: "Something went wrong",
								action: {},
							})
						}
					>
						Icon + action
					</DemoButton>
					<DemoButton
						onClick={() =>
							toast({
								helper: "cover",
								cover: COVER,
								message: "Downloaded. Play it offline from Collection",
								action: {},
							})
						}
					>
						Cover
					</DemoButton>
					<DemoButton
						onClick={() =>
							toast({
								helper: "yasmina",
								avatar: AVATAR,
								message: "Hey! I'm connected, playing your music",
								action: {},
							})
						}
					>
						Yasmina
					</DemoButton>
				</div>
			</main>
		</>
	),
};

function DemoButton({
	children,
	onClick,
}: {
	children: ReactNode;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			style={{
				appearance: "none",
				border: "0.66px solid rgb(255 255 255 / 0.16)",
				background: "rgb(255 255 255 / 0.06)",
				color: "#fff",
				font: "500 14px/1 var(--font-sans)",
				padding: "10px 16px",
				borderRadius: 999,
				cursor: "pointer",
				backdropFilter: "blur(20px)",
				WebkitBackdropFilter: "blur(20px)",
			}}
		>
			{children}
		</button>
	);
}
