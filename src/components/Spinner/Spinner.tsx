import type { CSSProperties, HTMLAttributes } from "react";

export type SpinnerSize = 16 | 24 | 32 | 40;

/**
 * Figma calls the brand-purple variant "Orange" (legacy name from when
 * Yango branding was orange — the actual rendered color is #A332FF).
 * Renamed to `accent` here for clarity per user feedback.
 */
export type SpinnerColor = "accent" | "white" | "black";

type Props = Omit<HTMLAttributes<HTMLSpanElement>, "color"> & {
	size?: SpinnerSize;
	color?: SpinnerColor;
	/** Aria label. Defaults to "Loading". Pass empty to mark decorative. */
	label?: string;
};

/**
 * Spinner — circular progress indicator. Sourced from Figma node 4371:72.
 *
 * 4 sizes (16/24/32/40) with a constant 4px stroke. The arc is solid for
 * 44% of the circumference and fades to transparent over the next 46%,
 * leaving a 10% gap — implemented with conic-gradient + radial mask so the
 * angular fade matches Figma 1:1 (no SVG approximation).
 */
export function Spinner({
	size = 32,
	color = "accent",
	label = "Loading",
	style,
	className,
	...rest
}: Props) {
	// Per Figma proportions: ring stroke = 4px, inner ellipse diameter = size - 5,
	// so the visible ring spans from (size-9)/2 to (size-1)/2 from the center.
	const halfSize = size / 2;
	const innerPct = ((halfSize - 4.5) / halfSize) * 100;
	const outerPct = ((halfSize - 0.5) / halfSize) * 100;
	const isLabeled = label.length > 0;

	return (
		<span
			data-yp-spinner
			data-color={color}
			role={isLabeled ? "status" : undefined}
			aria-label={isLabeled ? label : undefined}
			aria-hidden={isLabeled ? undefined : true}
			className={className}
			style={
				{
					width: size,
					height: size,
					"--yp-spinner-inner": `${innerPct}%`,
					"--yp-spinner-outer": `${outerPct}%`,
					...style,
				} as CSSProperties
			}
			{...rest}
		/>
	);
}
