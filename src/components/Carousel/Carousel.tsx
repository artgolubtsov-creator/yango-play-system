import { type HTMLAttributes, type ReactNode, useRef } from "react";
import { Icon } from "../Icon/Icon";
import { useCarousel } from "./useCarousel";

export type CarouselTone = "default" | "top10";

type Props = Omit<HTMLAttributes<HTMLElement>, "title"> & {
	/** Section heading (Headline 1 / Semibold 22). Required for a11y label. */
	title: ReactNode;
	/** Optional adornment to the left of the title (e.g. a Top-10 glyph). */
	titleAdornment?: ReactNode;
	/** Title colour scheme. `top10` uses the Figma thistle accent (#e2bce8). */
	tone?: CarouselTone;
	/** Carousel cards — typically <PosterCard/>, <Top10Card/>, etc. */
	children: ReactNode;
};

/**
 * Carousel — horizontal scroll-snap row with a section header.
 * Source: Figma 2:3742 (posters), 2:3789 (top-10), 2:3777 (vertical).
 *
 * Owns layout, scroll-snap, drag-to-scroll, edge fades, hover arrows,
 * keyboard nav, and RTL flip. The card content is supplied by the
 * caller — see PosterCard / Top10Card / VerticalCard / ShowAllCard.
 *
 * Card width is fluid: the card components themselves declare a
 * clamp(min, fluid, max). Aspect-ratio is preserved per card type.
 */
export function Carousel({
	title,
	titleAdornment,
	tone = "default",
	children,
	className,
	...rest
}: Props) {
	const trackRef = useRef<HTMLDivElement>(null);
	const { canPrev, canNext, prev, next, onTrackKeyDown } =
		useCarousel(trackRef);

	const labelText = typeof title === "string" ? title : undefined;

	return (
		<section
			data-yp-carousel
			data-tone={tone}
			aria-roledescription="carousel"
			aria-label={labelText}
			className={className}
			{...rest}
		>
			<header data-yp-carousel-header>
				<div data-yp-carousel-title>
					{titleAdornment}
					<h2>{title}</h2>
				</div>
			</header>

			<div data-yp-carousel-viewport>
				{/* The track is a scrollable region — it needs focus to receive
				 * keyboard scroll events (←/→). No semantic HTML element fits a
				 * "horizontally scrolling list of cards", and Radix/ARIA APG's
				 * carousel guidance accepts a focusable group here. */}
				{/* biome-ignore-start lint/a11y/useSemanticElements: scrollable strip has no semantic equivalent */}
				{/* biome-ignore-start lint/a11y/noNoninteractiveTabindex: scroll region needs keyboard focus */}
				<div
					ref={trackRef}
					data-yp-carousel-track
					role="group"
					tabIndex={0}
					onKeyDown={onTrackKeyDown}
					aria-label={labelText ? `${labelText} items` : undefined}
				>
					{children}
				</div>
				{/* biome-ignore-end lint/a11y/noNoninteractiveTabindex: end */}
				{/* biome-ignore-end lint/a11y/useSemanticElements: end */}

				<button
					type="button"
					data-yp-carousel-arrow="prev"
					aria-label="Previous"
					onClick={prev}
					hidden={!canPrev}
				>
					<Icon name="chevron-left" size={24} />
				</button>
				<button
					type="button"
					data-yp-carousel-arrow="next"
					aria-label="Next"
					onClick={next}
					hidden={!canNext}
				>
					<Icon name="chevron-right" size={24} />
				</button>
			</div>
		</section>
	);
}
