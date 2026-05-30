import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../Icon/Icon";
import { Footer, type FooterColumn } from "./Footer";

const COLUMNS: FooterColumn[] = [
	{
		title: "Watch",
		links: [
			{ label: "New Releases", href: "#" },
			{ label: "Crunchyroll anime collection", href: "#" },
			{ label: "Must-Watch", href: "#" },
			{ label: "Top Turkish Drama Series to Binge", href: "#" },
			{ label: "Best Egyptian TV Series", href: "#" },
			{ label: "Top Gulf (Khaleeji) Series", href: "#" },
			{ label: "Best Comedy Movies", href: "#" },
			{ label: "Best collections", href: "#" },
		],
	},
	{
		title: "Also with Yango Play",
		links: [
			{ label: "Activate Promo Code", href: "#" },
			{ label: "Yasmina AI Speaker", href: "#" },
			{ label: "Live TV", href: "#" },
		],
	},
	{
		title: "Other",
		links: [
			{ label: "Contact support", href: "#" },
			{ label: "Terms and conditions", href: "#" },
		],
	},
];

const SOCIAL = (
	<>
		<a href="#" aria-label="Facebook">
			<Icon name="facebook" size={24} />
		</a>
		<a href="#" aria-label="Instagram">
			<Icon name="instagram" size={24} />
		</a>
		<a href="#" aria-label="TikTok">
			<Icon name="tiktok" size={24} />
		</a>
	</>
);

const LEGAL = "© 2023–2026 Funtech Loyalty Cards Services LLC, 18+";

const meta: Meta<typeof Footer> = {
	title: "Composites/Footer",
	component: Footer,
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Desktop: StoryObj = {
	render: () => (
		<div style={{ background: "#000", minHeight: "100vh" }}>
			<Footer
				variant="desktop"
				columns={COLUMNS}
				social={SOCIAL}
				legal={LEGAL}
			/>
		</div>
	),
};

export const Mobile: StoryObj = {
	render: () => (
		<div
			style={{
				background: "#000",
				minHeight: "100vh",
				maxWidth: 414,
				margin: "0 auto",
			}}
		>
			<Footer variant="touch" columns={COLUMNS} social={SOCIAL} legal={LEGAL} />
		</div>
	),
};
