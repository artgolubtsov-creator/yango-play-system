import { type CSSProperties, type SVGProps, useId } from "react";
import { type IconName, type IconVariantOf, icons } from "./icons.generated";

type Variant = "fill" | "outline" | "ltr" | "rtl" | "default" | "alt";

type Props<N extends IconName> = Omit<SVGProps<SVGSVGElement>, "children"> & {
	name: N;
	/**
	 * Visual variant. Defaults to the first variant declared by the icon —
	 * `fill` for fill/outline icons, `ltr` for RTL-aware icons, `default` otherwise.
	 * TypeScript narrows `variant` to the variants that exist for the given `name`.
	 */
	variant?: IconVariantOf<N>;
	/** Size in CSS pixels (square). Defaults to 24. */
	size?: number | string;
	/** Optional accessible label. If omitted, the icon is decorative (aria-hidden). */
	label?: string;
};

export function Icon<N extends IconName>({
	name,
	variant,
	size = 24,
	label,
	className,
	style,
	...rest
}: Props<N>) {
	const def = icons[name];
	const variantKeys = Object.keys(def.variants) as Variant[];
	const key = (variant ?? variantKeys[0]) as Variant;
	const inner = (def.variants as Record<Variant, string>)[key];
	const labelId = useId();
	const aria = label
		? { role: "img" as const, "aria-labelledby": labelId }
		: { "aria-hidden": true };

	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="currentColor"
			focusable="false"
			className={className}
			style={
				{
					display: "inline-block",
					verticalAlign: "middle",
					flexShrink: 0,
					...style,
				} as CSSProperties
			}
			{...aria}
			{...rest}
		>
			{label ? <title id={labelId}>{label}</title> : null}
			<g
				// SVG content is generated at build time from trusted source files
				// (src/assets/icons/), never user input.
				dangerouslySetInnerHTML={{ __html: inner }}
			/>
		</svg>
	);
}

export type { IconName, IconVariantOf } from "./icons.generated";
export { icons };
