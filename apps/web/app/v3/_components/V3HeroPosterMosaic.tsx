"use client";

import { useEffect, useRef } from "react";
import "./V3HeroPosterMosaic.css";

const POSTERS = [
	"6-days",
	"al-sada-al-afadel",
	"assassins",
	"batal-al-alam",
	"deebo",
	"farqet-el-saher",
	"fasel-men",
	"restart",
	"rosesandchocolate",
	"sheqo",
	"sikosiko",
	"the-silk-kingdom",
	"watar-hasas",
];

function rotated(by: number): string[] {
	const a = [...POSTERS, ...POSTERS];
	return [...a.slice(by), ...a.slice(0, by)];
}

const ROWS = [
	rotated(0),
	rotated(3),
	rotated(7),
	rotated(11),
	rotated(2),
	rotated(8),
	rotated(5),
];

export function V3HeroPosterMosaic() {
	const planeRef = useRef<HTMLDivElement>(null);

	// Subtle cursor-driven parallax — desktop only, respects reduced-motion.
	// rAF + lerp gives spring-like easing without pulling in a motion lib.
	useEffect(() => {
		if (typeof window === "undefined") return;
		const isDesktop = window.matchMedia(
			"(hover: hover) and (pointer: fine)",
		).matches;
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (!isDesktop || reduced) return;

		const target = { x: 0, y: 0 };
		const current = { x: 0, y: 0 };
		let rafId = 0;
		let primed = false;

		const tick = () => {
			current.x += (target.x - current.x) * 0.05;
			current.y += (target.y - current.y) * 0.05;
			const el = planeRef.current;
			if (el) {
				el.style.setProperty("--mouse-x", current.x.toFixed(3));
				el.style.setProperty("--mouse-y", current.y.toFixed(3));
			}
			rafId = requestAnimationFrame(tick);
		};

		const onMove = (e: MouseEvent) => {
			target.x = e.clientX / window.innerWidth - 0.5;
			target.y = e.clientY / window.innerHeight - 0.5;
			// First real mousemove — snap current to target so the wall
			// doesn't visibly drift in from (0,0) when the cursor is already
			// off-center at page load.
			if (!primed) {
				primed = true;
				current.x = target.x;
				current.y = target.y;
			}
		};

		window.addEventListener("mousemove", onMove, { passive: true });
		rafId = requestAnimationFrame(tick);
		return () => {
			window.removeEventListener("mousemove", onMove);
			cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<div aria-hidden className="v3-mosaic-stage">
			<div ref={planeRef} className="v3-mosaic">
				{ROWS.map((row, ri) => (
					<div key={`row-${ri}`} className="v3-mosaic-row" data-row={ri}>
						{row.map((slug, i) => (
							<span
								key={`${ri}-${i}-${slug}`}
								className="v3-mosaic-tile"
								style={{ backgroundImage: `url(/v3/posters/${slug}.webp)` }}
							/>
						))}
					</div>
				))}
			</div>
			<div className="v3-mosaic-veil" />
		</div>
	);
}
