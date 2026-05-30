import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Badge } from "../Badge/Badge";
import { Carousel } from "./Carousel";
import { PosterCard } from "./cards/PosterCard";
import { ShowAllCard } from "./cards/ShowAllCard";
import { Top10Card } from "./cards/Top10Card";
import { VerticalCard } from "./cards/VerticalCard";

const HERO_BG: React.CSSProperties = {
	background:
		"radial-gradient(120% 80% at 30% 0%, #6a2a8e 0%, #1a0a2e 45%, #0a0612 100%)",
	minHeight: "100vh",
	color: "#fff",
};

const poster = (i: number) =>
	`https://picsum.photos/seed/yp-poster-${i}/640/360`;
const vertical = (i: number) =>
	`https://picsum.photos/seed/yp-vertical-${i}/400/600`;

type Movie = { title: string; notes: ReactNode[] };

/**
 * Demo dataset — the genre chip is a `<Badge tone="accent">` so the card
 * meta row picks up the Figma 8:7679 translucent-purple tag instead of
 * plain text. Secondary / primary tones show up as technical or premium
 * chips for variety.
 */
const MOVIES: Movie[] = [
	{
		title: "The Lost City",
		notes: [<Badge tone="accent">Drama</Badge>, <Badge tone="accent">2024</Badge>],
	},
	{
		title: "Midnight Echo",
		notes: [<Badge tone="accent">Thriller · Series</Badge>],
	},
	{
		title: "Crimson Frontier",
		notes: [<Badge tone="accent">Western</Badge>, <Badge tone="accent">2023</Badge>],
	},
	{
		title: "Blue Cartography",
		notes: [<Badge tone="accent">Documentary</Badge>],
	},
	{
		title: "Saffron Skies",
		notes: [<Badge tone="accent">Romance</Badge>, <Badge tone="accent">2024</Badge>],
	},
	{
		title: "Iron Tide",
		notes: [<Badge tone="accent">Action</Badge>, <Badge tone="secondary">Crunchyroll</Badge>],
	},
	{
		title: "Velvet Hours",
		notes: [<Badge tone="accent">Drama</Badge>, <Badge tone="accent">2025</Badge>],
	},
	{
		title: "Northern Pact",
		notes: [<Badge tone="accent">Mini-series</Badge>],
	},
	{
		title: "Glass Anchor",
		notes: [<Badge tone="accent">Sci-fi</Badge>, <Badge tone="accent">2024</Badge>],
	},
	{
		title: "Half Light",
		notes: [<Badge tone="accent">Drama</Badge>],
	},
];

const meta: Meta<typeof Carousel> = {
	title: "Composites/Carousel",
	component: Carousel,
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Posters: StoryObj = {
	render: () => (
		<div style={{ ...HERO_BG, paddingBlock: 32 }}>
			<div>
				<Carousel title="New Releases">
					{MOVIES.map((m, i) => (
						<PosterCard
							key={m.title}
							src={poster(i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
					<ShowAllCard orientation="poster" />
				</Carousel>
			</div>
		</div>
	),
};

export const Vertical: StoryObj = {
	render: () => (
		<div style={{ ...HERO_BG, paddingBlock: 32 }}>
			<div>
				<Carousel title="Top Series">
					{MOVIES.map((m, i) => (
						<VerticalCard
							key={m.title}
							src={vertical(i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
					<ShowAllCard orientation="vertical" />
				</Carousel>
			</div>
		</div>
	),
};

export const Top10: StoryObj = {
	render: () => (
		<div style={{ ...HERO_BG, paddingBlock: 32 }}>
			<div>
				<Carousel title="Top 10 in Saudi Arabia" tone="top10">
					{MOVIES.map((m, i) => (
						<Top10Card
							key={m.title}
							rank={i + 1}
							src={vertical(20 + i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
				</Carousel>
			</div>
		</div>
	),
};

export const Multiple: StoryObj = {
	name: "Multiple rows (real page feel)",
	render: () => (
		<div style={{ ...HERO_BG, paddingBlock: 32 }}>
			<div>
				<Carousel title="Continue Watching">
					{MOVIES.map((m, i) => (
						<PosterCard
							key={m.title}
							src={poster(40 + i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
				</Carousel>
				<Carousel title="Top 10 in Saudi Arabia" tone="top10">
					{MOVIES.map((m, i) => (
						<Top10Card
							key={m.title}
							rank={i + 1}
							src={vertical(50 + i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
				</Carousel>
				<Carousel title="Trending Now">
					{MOVIES.map((m, i) => (
						<VerticalCard
							key={m.title}
							src={vertical(60 + i)}
							alt={m.title}
							notes={m.notes}
						/>
					))}
					<ShowAllCard orientation="vertical" />
				</Carousel>
			</div>
		</div>
	),
};
