import "./Top10Digit.css";
import type { CSSProperties, HTMLAttributes } from "react";
import {
	DIGIT_RATIO,
	DIGIT_URL,
	type DigitChar,
	type DigitType,
} from "./digits";

export type Top10DigitTone = "chrome" | "purple" | "white" | "ghost";

type Props = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
	/** Numeric value 0–999. Multi-digit values render multiple glyphs in a row. */
	value: number;
	/** Glyph proportion. `wide` matches Figma top-10 default. */
	type?: DigitType;
	/** Render height in px (each glyph keeps its natural aspect ratio). */
	height?: number;
	/** Fill style. `purple` = the Figma reference at node 4:5248. */
	tone?: Top10DigitTone;
	/**
	 * Stretch glyphs to fill the parent box (no inline width/height).
	 * Use inside Top10Card where the slot has a fixed aspect ratio. The
	 * mask is stretched non-uniformly (`preserveAspectRatio="none"`),
	 * matching Figma's `size-full` digit treatment in node 2:3789.
	 */
	fluid?: boolean;
	/**
	 * Glyph behaviour inside a fluid slot. `stretch` (default, Figma
	 * top-10 wide) fills the slot via flex. `natural` keeps each glyph's
	 * native aspect ratio — pair with parent `justify-content` to anchor
	 * the glyph to a slot edge (used for condensed-on-mobile overlap).
	 */
	fit?: "stretch" | "natural";
};

/**
 * Top10Digit — kinetic numeric glyph from the Yango display set.
 * Source: Figma 3:5137 (glyph atlas) + 4:5248 (purple-gradient reference).
 *
 * Renders SVG glyphs as CSS masks so any tone can be painted on top
 * without re-exporting the asset. Each digit keeps its natural aspect
 * ratio; multi-digit values lay out in a tight row matching the Figma
 * spacing (3.2% of the height between glyphs).
 *
 * Used inside `Top10Card` for the carousel ranking column, but it's a
 * standalone primitive — drop it anywhere a kinetic numeral is wanted.
 */
export function Top10Digit({
	value,
	type = "wide",
	height,
	tone = "purple",
	fluid = false,
	fit = "stretch",
	className,
	style,
	...rest
}: Props) {
	const safeValue = Math.max(0, Math.min(999, Math.floor(value)));
	const chars = String(safeValue).split("") as DigitChar[];

	if (fluid) {
		return (
			<span
				data-yp-top10-digit
				data-tone={tone}
				data-fluid
				data-fit={fit}
				className={className}
				style={
					{
						display: "flex",
						alignItems: "stretch",
						...style,
					} as CSSProperties
				}
				{...rest}
			>
				{chars.map((char, i) => {
					const url = DIGIT_URL[type][char];
					const ratio = DIGIT_RATIO[type][char];
					const maskUrl = `url("${url}")`;
					const glyphStyle: CSSProperties =
						fit === "natural"
							? {
									display: "block",
									height: "100%",
									aspectRatio: String(ratio),
									maskImage: maskUrl,
									WebkitMaskImage: maskUrl,
								}
							: {
									display: "block",
									flex: 1,
									height: "100%",
									maskImage: maskUrl,
									WebkitMaskImage: maskUrl,
								};
					return (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: digits are stable per value
							key={`${char}-${i}`}
							data-yp-top10-digit-glyph
							style={glyphStyle}
						/>
					);
				})}
			</span>
		);
	}

	const h = height ?? 200;
	const gap = Math.round(h * 0.032);

	return (
		<span
			data-yp-top10-digit
			data-tone={tone}
			className={className}
			style={
				{
					display: "inline-flex",
					alignItems: "center",
					gap,
					height: h,
					...style,
				} as CSSProperties
			}
			{...rest}
		>
			{chars.map((char, i) => {
				const ratio = DIGIT_RATIO[type][char];
				const url = DIGIT_URL[type][char];
				const width = Math.round(h * ratio);
				const maskUrl = `url("${url}")`;
				return (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: digits are stable per value
						key={`${char}-${i}`}
						data-yp-top10-digit-glyph
						style={
							{
								display: "block",
								width,
								height: "100%",
								maskImage: maskUrl,
								WebkitMaskImage: maskUrl,
							} as CSSProperties
						}
					/>
				);
			})}
		</span>
	);
}
