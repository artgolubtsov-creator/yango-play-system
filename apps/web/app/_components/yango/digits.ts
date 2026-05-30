/**
 * Top10 digit assets — exported from Figma node 3:5137.
 * Each digit is a custom-drawn glyph shipped as an SVG mask. The mask
 * shape is rendered by Top10Digit, which overlays a CSS gradient via
 * `mask-image` so any tone (purple gradient, white, brand) can be
 * applied without re-exporting the asset.
 *
 * Two type variants:
 *   wide      — extended Italian display proportions (default top-10 carousel)
 *   condensed — narrow, compressed (used in tighter rows)
 *
 * SVG glyph files live under apps/web/public/top10-digits/ — referenced
 * here by their public URL (no bundler imports).
 */

export type DigitChar =
	| "0"
	| "1"
	| "2"
	| "3"
	| "4"
	| "5"
	| "6"
	| "7"
	| "8"
	| "9";
export type DigitType = "wide" | "condensed";

/**
 * Aspect ratios (width / height) sourced from the Figma frame sizes.
 * Used to compute render width from a target height while preserving
 * each glyph's natural proportions (a "1" is much narrower than an "8").
 */
export const DIGIT_RATIO: Record<DigitType, Record<DigitChar, number>> = {
	wide: {
		"0": 512 / 499,
		"1": 463 / 499,
		"2": 515 / 499,
		"3": 517 / 499,
		"4": 522 / 499,
		"5": 516 / 499,
		"6": 520 / 499,
		"7": 492 / 499,
		"8": 534 / 499,
		"9": 520 / 499,
	},
	condensed: {
		"0": 232 / 499,
		"1": 251 / 499,
		"2": 238 / 499,
		"3": 237 / 499,
		"4": 268 / 499,
		"5": 237 / 499,
		"6": 241 / 499,
		"7": 258 / 499,
		"8": 267 / 499,
		"9": 241 / 499,
	},
};

export const DIGIT_URL: Record<DigitType, Record<DigitChar, string>> = {
	wide: {
		"0": "/top10-digits/wide/0.svg",
		"1": "/top10-digits/wide/1.svg",
		"2": "/top10-digits/wide/2.svg",
		"3": "/top10-digits/wide/3.svg",
		"4": "/top10-digits/wide/4.svg",
		"5": "/top10-digits/wide/5.svg",
		"6": "/top10-digits/wide/6.svg",
		"7": "/top10-digits/wide/7.svg",
		"8": "/top10-digits/wide/8.svg",
		"9": "/top10-digits/wide/9.svg",
	},
	condensed: {
		"0": "/top10-digits/condensed/0.svg",
		"1": "/top10-digits/condensed/1.svg",
		"2": "/top10-digits/condensed/2.svg",
		"3": "/top10-digits/condensed/3.svg",
		"4": "/top10-digits/condensed/4.svg",
		"5": "/top10-digits/condensed/5.svg",
		"6": "/top10-digits/condensed/6.svg",
		"7": "/top10-digits/condensed/7.svg",
		"8": "/top10-digits/condensed/8.svg",
		"9": "/top10-digits/condensed/9.svg",
	},
};
