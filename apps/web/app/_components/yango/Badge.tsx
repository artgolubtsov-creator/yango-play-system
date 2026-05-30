import "./Badge.css";
import type { HTMLAttributes, ReactNode } from "react";

export type BadgeTone = "paywall" | "accent" | "secondary" | "primary";

type Props = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
	children: ReactNode;
	/**
	 * Visual treatment (Figma 8:7679):
	 *   - `paywall`   — 28px pill, brand purple→peach gradient (timer/CTA)
	 *   - `accent`    — translucent purple tag, white border, thistle text
	 *   - `secondary` — dark tag, white border, white text
	 *   - `primary`   — white tag, black text
	 *
	 * Tag tones (`accent`/`secondary`/`primary`) share a 6px-radius small
	 * shape; only `paywall` is the larger pill.
	 */
	tone?: BadgeTone;
	/**
	 * Optional leading glyph. Sized 10×10 for tag tones, 16×16 for
	 * paywall — pass any SVG / Icon. Component doesn't enforce a library
	 * so consumers can drop in domain glyphs (movies-spark, etc.).
	 */
	leadingIcon?: ReactNode;
};

/**
 * Badge — pill / tag label. Source: Figma 8:7679.
 *
 * Default tone is `accent` (the most common usage — genre tag under a
 * carousel title). For paywall countdowns use `paywall` to opt into the
 * large gradient pill.
 */
export function Badge({
	children,
	tone = "accent",
	leadingIcon,
	className,
	...rest
}: Props) {
	return (
		<span data-yp-badge data-tone={tone} className={className} {...rest}>
			{leadingIcon != null && (
				<span data-yp-badge-icon aria-hidden="true">
					{leadingIcon}
				</span>
			)}
			<span data-yp-badge-label>{children}</span>
		</span>
	);
}
