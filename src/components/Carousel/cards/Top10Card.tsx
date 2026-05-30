import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import type { DigitType } from "../../Top10Digit/digits";
import { Top10Digit } from "../../Top10Digit/Top10Digit";

type Props = Omit<HTMLAttributes<HTMLAnchorElement>, "children" | "title"> & {
	rank: number;
	src: string;
	alt: string;
	/** Visible movie title. Defaults to `alt`. */
	title?: string;
	/**
	 * Up to two supplemental notes under the title. Strings render as the
	 * accent-purple note row from Figma; pass `<Badge>` elements for the
	 * tag-shaped genre chips (8:7679).
	 */
	notes?: ReactNode[];
	href?: string;
	/**
	 * Override the auto-picked digit proportion. By default the card uses
	 * `wide` on desktop and switches to `condensed` below 768px so the
	 * narrow phone slot doesn't squash the wide italic glyphs.
	 */
	digitType?: DigitType;
};

/**
 * Top-10 card — kinetic numeral hugging the poster's left edge with the
 * title and supplemental notes stacked underneath.
 *
 * Two responsive layouts driven by the digit type:
 *   • `wide` (≥768px, Figma 2:3789) — digit slot left, poster right (149w),
 *     they overlap by ~30px in a 324×224 cover. Meta sits under the poster.
 *   • `condensed` (<768px, Figma 7:7058) — poster-shaped 148px container
 *     with the digit anchored to `left:-75px`, half-overhanging into the
 *     gutter. Meta spans the container width.
 *
 * Each card sets `z-index: var(--yp-rank-z)` from `rank` so the lower-
 * ranked digit always renders above the next card's poster (mirrors
 * Figma's per-card z-stack on node 7:7066).
 */
export function Top10Card({
	rank,
	src,
	alt,
	title,
	notes,
	href = "#",
	digitType,
	className,
	style,
	...rest
}: Props) {
	const isCompact = useMediaQuery("(max-width: 767px)");
	const type: DigitType = digitType ?? (isCompact ? "condensed" : "wide");
	const visibleTitle = title ?? alt;
	const safeNotes = (notes ?? []).filter((n) => n != null && n !== "").slice(0, 2);

	return (
		<a
			href={href}
			data-yp-card="top10"
			data-digit-type={type}
			className={className}
			aria-label={`#${rank} — ${alt}`}
			style={
				{ "--yp-rank-z": String(100 - rank), ...style } as CSSProperties
			}
			{...rest}
		>
			<div data-yp-card-cover>
				<Top10Digit
					value={rank}
					type={type}
					tone="purple"
					fluid
					fit={type === "condensed" ? "natural" : "stretch"}
					data-yp-top10-card-digit
				/>
				<img src={src} alt="" loading="lazy" draggable={false} />
			</div>
			{(visibleTitle || safeNotes.length > 0) && (
				<div data-yp-card-meta>
					{visibleTitle && <span data-yp-card-title>{visibleTitle}</span>}
					{safeNotes.length > 0 && (
						<div data-yp-card-notes>
							{safeNotes.map((note, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: notes are positional and rare to reorder
								<span data-yp-card-note key={i}>
									{note}
								</span>
							))}
						</div>
					)}
				</div>
			)}
		</a>
	);
}
