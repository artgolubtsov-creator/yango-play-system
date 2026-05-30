import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { type TabItem, Tabs } from "../Tabs/Tabs";
import { LanguageSwitcher, type LangValue } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { Navigation, type NavVariant } from "./Navigation";

/** Returns the variant the consumer should use for the current viewport. */
function useAutoVariant(forced?: NavVariant): NavVariant {
	const isCompact = useMediaQuery("(max-width: 767px)");
	if (forced) return forced;
	return isCompact ? "touch" : "desktop";
}

const DESKTOP_LINKS: TabItem[] = [
	{ href: "/", label: "Home", active: true },
	{ href: "/crunchyroll", label: "Crunchyroll" },
	{ href: "/collection", label: "My Collection" },
	{ href: "/live", label: "Live TV" },
	{ href: "/music", label: "Music" },
	{ href: "/yasmina", label: "Yasmina" },
	{ href: "/games", label: "Games" },
];

const MOBILE_LINKS: TabItem[] = [
	{ href: "/", label: "Home", active: true },
	{ href: "/live", label: "Live TV" },
	{ href: "/music", label: "Music" },
	{ href: "/yasmina", label: "Yasmina" },
	{ href: "/games", label: "Games" },
];

function GiftLink({ label }: { label: string }) {
	return (
		<a
			href="#"
			style={{
				display: "inline-flex",
				alignItems: "center",
				gap: 6,
				padding: "4px 0",
				color: "rgb(255 255 255 / 0.6)",
				fontFamily: "var(--font-sans)",
				fontSize: 13,
				lineHeight: "18px",
				fontWeight: 500,
				textDecoration: "none",
			}}
		>
			<Icon name="tv" size={24} />
			<span>{label}</span>
		</a>
	);
}

const HERO_BG: React.CSSProperties = {
	background:
		"radial-gradient(120% 80% at 30% 0%, #6a2a8e 0%, #1a0a2e 45%, #0a0612 100%)",
	minHeight: "100vh",
	color: "#fff",
};

function Frame({
	title,
	hint,
	children,
}: {
	title: string;
	hint?: string;
	children: React.ReactNode;
}) {
	return (
		<section style={{ marginBottom: 40 }}>
			<header style={{ padding: "0 60px 16px" }}>
				<h2
					style={{
						margin: 0,
						color: "#fff",
						fontSize: 28,
						lineHeight: "32px",
						fontWeight: 700,
					}}
				>
					{title}
				</h2>
				{hint ? (
					<p
						style={{
							margin: "8px 0 0",
							color: "rgb(255 255 255 / 0.6)",
							fontSize: 15,
							lineHeight: "20px",
							maxWidth: "60ch",
						}}
					>
						{hint}
					</p>
				) : null}
			</header>
			<div style={{ position: "relative" }}>{children}</div>
		</section>
	);
}

const meta: Meta<typeof Navigation> = {
	title: "Composites/Navigation",
	component: Navigation,
	parameters: { layout: "fullscreen" },
};
export default meta;

function DesktopUnauthorized({
	variant: forced,
}: {
	variant?: NavVariant;
} = {}) {
	const variant = useAutoVariant(forced);
	const [lang, setLang] = useState<LangValue>("en");
	return (
		<Navigation
			variant={variant}
			logo={<Logo size={variant === "desktop" ? "desktop" : "touch"} />}
			links={
				<Tabs
					items={variant === "desktop" ? DESKTOP_LINKS : MOBILE_LINKS}
					size={variant === "desktop" ? "desktop" : "touch"}
				/>
			}
			right={
				<>
					<Button size={variant === "desktop" ? 32 : 24} type="secondary">
						Promo code
					</Button>
					<LanguageSwitcher
						value={lang}
						onChange={setLang}
						size={variant === "desktop" ? "desktop" : "touch"}
					/>
					<Button size={variant === "desktop" ? 32 : 24} type="primary">
						Log in
					</Button>
				</>
			}
		/>
	);
}

function DesktopAuthorizedPlus({
	variant: forced,
}: {
	variant?: NavVariant;
} = {}) {
	const variant = useAutoVariant(forced);
	return (
		<Navigation
			variant={variant}
			logo={<Logo size={variant === "desktop" ? "desktop" : "touch"} />}
			links={
				<Tabs
					items={variant === "desktop" ? DESKTOP_LINKS : MOBILE_LINKS}
					size={variant === "desktop" ? "desktop" : "touch"}
				/>
			}
			right={
				variant === "desktop" ? (
					<>
						<GiftLink label="Yango Play for TV and mobile" />
						<Avatar
							size={48}
							src="https://picsum.photos/seed/yp-user-1/120/120"
							alt="Profile"
						/>
					</>
				) : (
					<>
						<Icon name="tv" size={24} />
						<Avatar
							size={36}
							src="https://picsum.photos/seed/yp-user-1/120/120"
							alt="Profile"
						/>
					</>
				)
			}
		/>
	);
}

function DesktopAuthorizedNoPlus({
	variant: forced,
}: {
	variant?: NavVariant;
} = {}) {
	const variant = useAutoVariant(forced);
	return (
		<Navigation
			variant={variant}
			logo={<Logo size={variant === "desktop" ? "desktop" : "touch"} />}
			links={
				<Tabs
					items={variant === "desktop" ? DESKTOP_LINKS : MOBILE_LINKS}
					size={variant === "desktop" ? "desktop" : "touch"}
				/>
			}
			right={
				<>
					<Button size={variant === "desktop" ? 32 : 24} type="plus">
						Subscribe now
					</Button>
					<Avatar
						size={variant === "desktop" ? 48 : 36}
						src="https://picsum.photos/seed/yp-user-2/120/120"
						alt="Profile"
					/>
				</>
			}
		/>
	);
}

export const Desktop: StoryObj = {
	render: () => (
		<div style={HERO_BG}>
			<Frame
				title="Unauthorized"
				hint="Logo · links · Promo code button · Lang switch · Log in button"
			>
				<DesktopUnauthorized />
			</Frame>
			<Frame
				title="Authorized + Plus"
				hint="Logo · links · gift link · TV icon · avatar (48px)"
			>
				<DesktopAuthorizedPlus />
			</Frame>
			<Frame
				title="Authorized, no Plus"
				hint="Logo · links · subscribe (plus gradient) · avatar"
			>
				<DesktopAuthorizedNoPlus />
			</Frame>
		</div>
	),
};

export const Mobile: StoryObj = {
	render: () => (
		<div style={{ ...HERO_BG, maxWidth: 414, margin: "0 auto" }}>
			<Frame
				title="Unauthorized"
				hint="Solid black bar · logo · right cluster · links underneath"
			>
				<DesktopUnauthorized variant="touch" />
			</Frame>
			<Frame title="Authorized + Plus" hint="Avatar 36px · TV icon">
				<DesktopAuthorizedPlus variant="touch" />
			</Frame>
		</div>
	),
};

function ScrollDemoNav() {
	const variant = useAutoVariant();
	const [lang, setLang] = useState<LangValue>("en");
	const isDesktop = variant === "desktop";
	return (
		<Navigation
			variant={variant}
			logo={<Logo size={isDesktop ? "desktop" : "touch"} />}
			links={
				<Tabs
					items={isDesktop ? DESKTOP_LINKS : MOBILE_LINKS}
					size={isDesktop ? "desktop" : "touch"}
				/>
			}
			right={
				<>
					<Button size={isDesktop ? 32 : 24} type="secondary">
						Promo code
					</Button>
					<LanguageSwitcher
						value={lang}
						onChange={setLang}
						size={isDesktop ? "desktop" : "touch"}
					/>
					<Button size={isDesktop ? 32 : 24} type="primary">
						Log in
					</Button>
				</>
			}
		/>
	);
}

export const ScrollDemo: StoryObj = {
	parameters: { layout: "fullscreen" },
	render: () => {
		return (
			<div style={{ ...HERO_BG, minHeight: "200vh", position: "relative" }}>
				<div
					style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}
				>
					<ScrollDemoNav />
				</div>
				<div
					style={{
						padding: "120px 60px 80px",
						maxWidth: 1440,
						margin: "0 auto",
						color: "#fff",
					}}
				>
					<h1
						style={{
							fontSize: 56,
							lineHeight: "60px",
							margin: 0,
							fontWeight: 800,
						}}
					>
						Watch what you want
					</h1>
					<p
						style={{
							marginTop: 16,
							maxWidth: "55ch",
							color: "rgb(255 255 255 / 0.7)",
							fontSize: 18,
							lineHeight: "28px",
						}}
					>
						Прокрути страницу — нав-бар проявит градиентный фон и progressive
						backdrop blur. Без скролла он остаётся прозрачным.
					</p>
					<div style={{ marginTop: 80, display: "grid", gap: 24 }}>
						{Array.from({ length: 8 }).map((_, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: stable demo placeholder
							<div
								key={i}
								style={{
									height: 200,
									borderRadius: 16,
									background: "rgb(255 255 255 / 0.05)",
									border: "1px solid rgb(255 255 255 / 0.08)",
								}}
							/>
						))}
					</div>
				</div>
			</div>
		);
	},
};
