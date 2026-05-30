"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/app/_components/yango/Badge";
import { V3TitleDialog } from "./V3TitleDialog";
import { useLang } from "../_i18n/LangContext";
import "./V3TopTitles.css";

type Title = {
	slug: string;
	title: string;
	year: number;
	age: string;
	type: string;
	tags: string[];
	description: string;
};

const TITLES: Title[] = [
	{
		slug: "batal-al-alam",
		title: "Batal Al Alam",
		year: 2025,
		age: "16+",
		type: "Series",
		tags: ["Yango Original", "Drama"],
		description:
			"A street boxer fights his way through the underworld of Cairo to become world champion, facing a corrupt promoter and the family he left behind.",
	},
	{
		slug: "one-piece",
		title: "One Piece",
		year: 1999,
		age: "12+",
		type: "Anime",
		tags: ["Crunchyroll", "Adventure"],
		description:
			"Monkey D. Luffy and his Straw Hat Pirates sail the Grand Line in search of the legendary One Piece, the ultimate treasure that will crown the next Pirate King.",
	},
	{
		slug: "champions-league",
		title: "Champions League",
		year: 2026,
		age: "0+",
		type: "Live",
		tags: ["Sports", "MBC Action"],
		description:
			"Europe's biggest club football competition, live on Yango Play. Catch every matchday, every goal, every twist on the road to the Budapest 26 Final.",
	},
	{
		slug: "gang-of-el-max",
		title: "The Gang of El Max",
		year: 2024,
		age: "16+",
		type: "Movie",
		tags: ["Comedy", "Action"],
		description:
			"A retired crew of small-time crooks pulls one last heist across the back roads of Alexandria — and discovers their family is the real score.",
	},
	{
		slug: "silk-kingdom",
		title: "The Silk Kingdom",
		year: 2024,
		age: "16+",
		type: "Series",
		tags: ["Drama", "Historical"],
		description:
			"A blinded warrior and a fierce dagger-keeper rise through a fractured empire built on the silk trade, between ancient blood feuds and unlikely allies.",
	},
];

export function V3TopTitles() {
	const ref = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);
	const [active, setActive] = useState<Title | null>(null);
	const { t } = useLang();

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setRevealed(true);
					io.disconnect();
				}
			},
			{ rootMargin: "0px 0px -10% 0px" },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	function close() {
		setActive(null);
	}

	function handleGetStarted() {
		setActive(null);
		// Defer scroll until after the dialog finishes closing so the
		// scroll target isn't fighting the dialog's own close animation.
		requestAnimationFrame(() => {
			document
				.getElementById("plans")
				?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	}

	return (
		<section
			ref={ref}
			className="v3-section v3-top5"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-shell">
				<header className="v3-top5-head">
					<h2 className="v3-h2">{t("top5.title")}</h2>
					<p className="v3-top5-sub v3-body-s">{t("top5.sub")}</p>
				</header>

				<ul className="v3-top5-grid">
					{TITLES.map((t) => (
						<li key={t.slug} className="v3-top5-card">
							<button
								type="button"
								className="v3-top5-link"
								onClick={() => setActive(t)}
								aria-label={`Open details for ${t.title}`}
							>
								<span
									className="v3-top5-poster"
									role="img"
									aria-label={t.title}
									style={{
										backgroundImage: `url(/v3/top5/${t.slug}.jpg)`,
									}}
								/>
								<span className="v3-top5-meta">
									<span className="v3-top5-title text-display-m">
										{t.title}
									</span>
									<span className="v3-top5-tags">
										{t.tags.map((tag) => (
											<Badge key={tag} tone="accent">
												{tag}
											</Badge>
										))}
									</span>
								</span>
							</button>
						</li>
					))}
				</ul>
			</div>

			<V3TitleDialog
				active={
					active
						? { ...active, posterSrc: `/v3/top5/${active.slug}.jpg` }
						: null
				}
				onClose={close}
				onGetStarted={handleGetStarted}
			/>
		</section>
	);
}
