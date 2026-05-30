"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/app/_components/yango/Badge";
import { Button } from "@/app/_components/yango/Button";
import { Top10Digit } from "@/app/_components/yango/Top10Digit";
import { V3TitleDialog } from "./V3TitleDialog";
import { useLang } from "../_i18n/LangContext";
import "./V3HeroCarousel.css";

type Entry = {
	rank: number;
	slug: string;
	title: string;
	tags: string[];
	year: number;
	age: string;
	type: string;
	description: string;
};

const TOP10: Entry[] = [
	{
		rank: 1,
		slug: "batal-al-alam",
		title: "Batal Al Alam",
		tags: ["Drama", "Egypt"],
		year: 2025,
		age: "16+",
		type: "Series",
		description:
			"A street boxer fights his way through the underworld of Cairo to become world champion, facing a corrupt promoter and the family he left behind.",
	},
	{
		rank: 2,
		slug: "the-silk-kingdom",
		title: "The Silk Kingdom",
		tags: ["Drama", "Historical"],
		year: 2024,
		age: "16+",
		type: "Series",
		description:
			"A blinded warrior and a fierce dagger-keeper rise through a fractured empire built on the silk trade, between ancient blood feuds and unlikely allies.",
	},
	{
		rank: 3,
		slug: "watar-hasas",
		title: "Watar Hasas",
		tags: ["Drama", "Egypt"],
		year: 2024,
		age: "16+",
		type: "Series",
		description:
			"Three lives collide in a Cairo love triangle where every secret pulls at a different sensitive chord. A 45-episode drama led by Saba Mubarak.",
	},
	{
		rank: 4,
		slug: "fasel-men",
		title: "Fasel Men",
		tags: ["Comedy", "Egypt"],
		year: 2024,
		age: "12+",
		type: "Movie",
		description:
			"Saleh discovers a glowing portal in his garage that leads to a parallel universe where life looks happier — until he tries to make the swap permanent.",
	},
	{
		rank: 5,
		slug: "al-sada-al-afadel",
		title: "Al Sada Al Afadel",
		tags: ["Comedy", "Egypt"],
		year: 2025,
		age: "12+",
		type: "Movie",
		description:
			"When patriarch Galal disappears, his sons inherit chaos: hidden debts, suspicious artefacts, and a stranger demanding payment. Family mayhem at full speed.",
	},
	{
		rank: 6,
		slug: "farqet-el-saher",
		title: "Farqet El Saher",
		tags: ["Mystery", "Egypt"],
		year: 2024,
		age: "16+",
		type: "Series",
		description:
			"Three childhood friends turn art thieves, lifting a masterpiece from the Mahmoud Khalil Museum and smuggling it to a Moroccan auction — until one of them is caught.",
	},
	{
		rank: 7,
		slug: "sheqo",
		title: "Sheqo",
		tags: ["Action", "Egypt"],
		year: 2024,
		age: "16+",
		type: "Movie",
		description:
			"Two thieves running heists for a powerful boss let love wreck the plan: one falls for his mark, the other for a performance artist. Action-comedy chaos.",
	},
	{
		rank: 8,
		slug: "6-days",
		title: "6 Days",
		tags: ["Drama", "Egypt"],
		year: 2025,
		age: "12+",
		type: "Movie",
		description:
			"Youssef and Alia were separated as teenagers. Across six chance meetings on the same date, they trace what's left of the love they never finished.",
	},
	{
		rank: 9,
		slug: "rosesandchocolate",
		title: "Roses & Chocolate",
		tags: ["Drama", "Yango Original"],
		year: 2024,
		age: "16+",
		type: "Series",
		description:
			"A fearless TV host and a star lawyer fall hard on camera — then the toxic spiral begins. Inspired by real events that shocked the region.",
	},
	{
		rank: 10,
		slug: "restart",
		title: "Restart",
		tags: ["Comedy", "Egypt"],
		year: 2025,
		age: "12+",
		type: "Movie",
		description:
			"Mohamed, a phone technician with big dreams, chases viral fame with Afaf — and almost loses what actually matters when the spotlight hits.",
	},
];

export function V3HeroCarousel() {
	const trackRef = useRef<HTMLDivElement>(null);
	const sectionRef = useRef<HTMLElement>(null);
	const [canPrev, setCanPrev] = useState(false);
	const [canNext, setCanNext] = useState(true);
	const [revealed, setRevealed] = useState(false);
	const [active, setActive] = useState<Entry | null>(null);
	const { t, dir } = useLang();
	const isRtl = dir === "rtl";
	/* Chevron is a physical glyph — swap which icon goes on which side so
	   "prev" always points toward earlier content and "next" toward later. */
	const prevIcon = isRtl ? "chevron-right" : "chevron-left";
	const nextIcon = isRtl ? "chevron-left" : "chevron-right";

	function handleGetStarted() {
		setActive(null);
		requestAnimationFrame(() => {
			document
				.getElementById("plans")
				?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	}

	useEffect(() => {
		const el = sectionRef.current;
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

	const recompute = useCallback(() => {
		const el = trackRef.current;
		if (!el) return;
		const max = el.scrollWidth - el.clientWidth;
		const left = Math.abs(el.scrollLeft);
		const SLOP = 2;
		setCanPrev(left > SLOP);
		setCanNext(max - left > SLOP);
	}, []);

	useEffect(() => {
		const el = trackRef.current;
		if (!el) return;
		recompute();
		el.addEventListener("scroll", recompute, { passive: true });
		const ro = new ResizeObserver(recompute);
		ro.observe(el);
		return () => {
			el.removeEventListener("scroll", recompute);
			ro.disconnect();
		};
	}, [recompute]);

	const step = useCallback((direction: 1 | -1) => {
		const el = trackRef.current;
		if (!el) return;
		const first = el.firstElementChild as HTMLElement | null;
		if (!first) return;
		const gap = Number.parseFloat(getComputedStyle(el).columnGap || "0");
		const cardWidth = first.getBoundingClientRect().width + gap;
		el.scrollBy({ left: cardWidth * direction, behavior: "smooth" });
	}, []);

	return (
		<section
			ref={sectionRef}
			className="v3-section v3-hero-carousel"
			aria-label="Trending now"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-shell">
				<h2 className="v3-h2">{t("carousel.title")}</h2>
			</div>
			<div
				className="v3-hero-carousel-viewport"
				data-can-prev={canPrev ? "true" : "false"}
				data-can-next={canNext ? "true" : "false"}
			>
				<div className="v3-hero-carousel-track" ref={trackRef}>
					{TOP10.map((t) => (
						<article
							key={t.rank}
							className="v3-top10-card"
							style={{ "--yp-rank-z": 100 - t.rank } as CSSProperties}
						>
							<button
								type="button"
								className="v3-top10-cover-button"
								onClick={() => setActive(t)}
								aria-label={`Open details for ${t.title}`}
							>
								<span className="v3-top10-cover">
									<Top10Digit
										value={t.rank}
										type={t.rank >= 10 ? "wide" : "condensed"}
										fit={t.rank >= 10 ? "stretch" : "natural"}
										tone="purple"
										fluid
									/>
									<span
										className="v3-top10-poster"
										role="img"
										aria-label={t.title}
										style={{ backgroundImage: `url(/v3/posters/${t.slug}.webp)` }}
									/>
								</span>
							</button>
							<div className="v3-top10-meta">
								<span className="v3-top10-title">{t.title}</span>
								<div className="v3-top10-tags">
									{t.tags.map((tag) => (
										<Badge key={tag} tone="accent">
											{tag}
										</Badge>
									))}
								</div>
							</div>
						</article>
					))}
				</div>

				<div
					className="v3-hero-carousel-arrow"
					data-side="prev"
					data-show={canPrev ? "true" : "false"}
				>
					<Button
						type="secondary"
						size={44}
						iconOnly={prevIcon}
						aria-label="Previous titles"
						onClick={() => step(-1)}
					/>
				</div>
				<div
					className="v3-hero-carousel-arrow"
					data-side="next"
					data-show={canNext ? "true" : "false"}
				>
					<Button
						type="secondary"
						size={44}
						iconOnly={nextIcon}
						aria-label="Next titles"
						onClick={() => step(1)}
					/>
				</div>
			</div>

			<V3TitleDialog
				active={
					active
						? {
								slug: active.slug,
								title: active.title,
								year: active.year,
								age: active.age,
								type: active.type,
								tags: active.tags,
								description: active.description,
								/* Hi-res copy for the dialog — small carousel card keeps
							   the lighter /v3/posters/ asset to stay fast. */
							posterSrc: `/v3/top10-hi/${active.slug}.jpg`,
							}
						: null
				}
				onClose={() => setActive(null)}
				onGetStarted={handleGetStarted}
			/>
		</section>
	);
}
