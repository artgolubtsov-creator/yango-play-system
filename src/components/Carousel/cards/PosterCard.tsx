import type { HTMLAttributes, ReactNode } from "react";

type Props = Omit<HTMLAttributes<HTMLAnchorElement>, "children" | "title"> & {
	src: string;
	alt: string;
	/** Visible movie title under the poster. Defaults to `alt`. */
	title?: string;
	/**
	 * Up to two supplemental notes under the title. Strings render as the
	 * accent-purple note row from Figma; pass `<Badge>` elements for the
	 * tag-shaped genre chips (8:7679).
	 */
	notes?: ReactNode[];
	href?: string;
};

/**
 * Horizontal poster card — 16:9 cover, optional title + notes underneath.
 * Source: Figma 2:3742 (324×182 reference; we ship a clamp-based fluid
 * width that respects the original max).
 */
export function PosterCard({
	src,
	alt,
	title,
	notes,
	href = "#",
	className,
	...rest
}: Props) {
	const visibleTitle = title ?? alt;
	const safeNotes = (notes ?? []).filter((n) => n != null && n !== "").slice(0, 2);

	return (
		<a
			href={href}
			data-yp-card="poster"
			className={className}
			aria-label={alt}
			{...rest}
		>
			<div data-yp-card-cover>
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
