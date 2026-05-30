import type { CSSProperties, ImgHTMLAttributes } from "react";

export type AvatarSize = 24 | 32 | 36 | 40 | 48 | 60 | 80 | 124 | 148;

type Props = Omit<
	ImgHTMLAttributes<HTMLImageElement>,
	"src" | "alt" | "width" | "height"
> & {
	size?: AvatarSize | number;
	src?: string;
	alt: string;
};

/**
 * Avatar — round profile picture. Sourced from Figma node 4387:1733.
 *
 * v1: just sizes + image (per user — без plus-бейджа, child/adult, lock,
 * pin, bears, points). Size from Figma's 9-size scale.
 *
 * Image fills the circle via object-fit: cover. When no src is provided we
 * render an empty circle in --color-fill-8 as a placeholder — landings can
 * pass an SVG/initials child later when designer specifies a fallback.
 */
export function Avatar({
	size = 48,
	src,
	alt,
	className,
	style,
	...rest
}: Props) {
	return (
		<span
			data-yp-avatar
			className={className}
			style={{ width: size, height: size, ...style } as CSSProperties}
		>
			{src ? (
				<img src={src} alt={alt} loading="lazy" decoding="async" {...rest} />
			) : null}
		</span>
	);
}
