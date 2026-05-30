import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Popup } from "./Popup";

const meta: Meta<typeof Popup> = {
	title: "Composites/Popup",
	component: Popup,
	parameters: { layout: "fullscreen" },
};
export default meta;

const PAGE_BG: React.CSSProperties = {
	background:
		"radial-gradient(120% 80% at 30% 0%, #6a2a8e 0%, #1a0a2e 45%, #0a0612 100%)",
	minHeight: "100vh",
	display: "grid",
	placeItems: "center",
	color: "#fff",
};

const TRIGGER: React.CSSProperties = {
	border: 0,
	borderRadius: 9999,
	padding: "14px 24px",
	background: "linear-gradient(135deg, #a332ff 54%, #d633ff 100%)",
	color: "#fff",
	fontFamily: "var(--font-sans)",
	fontWeight: 700,
	fontSize: 15,
	cursor: "pointer",
};

// Static visual placeholder so the story works without external assets.
const BG = "https://picsum.photos/seed/yp-popup-bg/1200/1400";

export const PrimaryOnly: StoryObj = {
	render: () => {
		const [open, setOpen] = useState(false);
		return (
			<div style={PAGE_BG}>
				<button type="button" style={TRIGGER} onClick={() => setOpen(true)}>
					Open popup
				</button>
				<Popup
					open={open}
					onClose={() => setOpen(false)}
					bgSrc={BG}
					title="Switch to a bigger screen?"
					subtitle="Watch Faqret El Saher on TV — and it's easy to set up!"
					primary={{ label: "Connect nearby TV" }}
				/>
			</div>
		);
	},
};

export const PrimaryAndSecondary: StoryObj = {
	render: () => {
		const [open, setOpen] = useState(false);
		return (
			<div style={PAGE_BG}>
				<button type="button" style={TRIGGER} onClick={() => setOpen(true)}>
					Open popup
				</button>
				<Popup
					open={open}
					onClose={() => setOpen(false)}
					bgSrc={BG}
					title="Switch to a bigger screen?"
					subtitle="Watch Faqret El Saher on TV — and it's easy to set up!"
					primary={{ label: "Connect nearby TV" }}
					secondary={{ label: "Remind me later" }}
				/>
			</div>
		);
	},
};

export const InitiallyOpen: StoryObj = {
	name: "Initially open (for visual review)",
	render: () => {
		const [open, setOpen] = useState(true);
		return (
			<div style={PAGE_BG}>
				<button type="button" style={TRIGGER} onClick={() => setOpen(true)}>
					Reopen
				</button>
				<Popup
					open={open}
					onClose={() => setOpen(false)}
					bgSrc={BG}
					title="Switch to a bigger screen?"
					subtitle="Watch Faqret El Saher on TV — and it's easy to set up!"
					primary={{ label: "Connect nearby TV" }}
					secondary={{ label: "Remind me later" }}
				/>
			</div>
		);
	},
};
