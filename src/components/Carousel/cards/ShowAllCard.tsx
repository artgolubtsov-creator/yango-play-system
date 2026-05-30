import type { HTMLAttributes } from "react";
import { Icon } from "../../Icon/Icon";

export type ShowAllCardOrientation = "poster" | "vertical";

type Props = Omit<HTMLAttributes<HTMLAnchorElement>, "children"> & {
	href?: string;
	label?: string;
	/** Match the row's card aspect — poster (16:9) or vertical (2:3). */
	orientation?: ShowAllCardOrientation;
};

/**
 * Terminal "Show all" card for carousels.
 * Source: Figma 2:3750 / 2:3785.
 *
 * Renders the same footprint as the surrounding cards so the row stays
 * geometrically consistent. The CTA is a 60px circular icon button +
 * label, both centred.
 */
export function ShowAllCard({
	href = "#",
	label = "Show all",
	orientation = "poster",
	className,
	...rest
}: Props) {
	return (
		<a
			href={href}
			data-yp-card="show-all"
			data-orientation={orientation}
			className={className}
			aria-label={label}
			{...rest}
		>
			<span data-yp-show-all-stack data-no-drag>
				<span data-yp-show-all-button>
					<Icon name="chevron-right" size={24} />
				</span>
				<span data-yp-show-all-label>{label}</span>
			</span>
		</a>
	);
}
