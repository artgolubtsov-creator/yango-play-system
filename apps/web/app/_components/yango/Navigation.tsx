import "./Navigation.css";
import type { HTMLAttributes, ReactNode } from "react";

export type NavVariant = "desktop" | "touch";

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
	variant?: NavVariant;
	logo: ReactNode;
	links?: ReactNode;
	right?: ReactNode;
};

/**
 * Top navigation. Sources:
 *   desktop — Figma node 1:3794
 *   touch   — Figma node 1:3925
 *
 * Layout-only — pass logo, links, and a right-side slot so landings can
 * compose any combination of buttons without Navigation knowing about them.
 *
 * Background: a layered region with multi-stage backdrop-blur (real
 * progressive blur, not a single uniform blur). Always visible — the
 * Figma spec wants the nav legible over any hero/poster regardless of
 * scroll position.
 */
export function Navigation({
	variant = "desktop",
	logo,
	links,
	right,
	className,
	...rest
}: Props) {
	return (
		<header data-yp-nav data-variant={variant} className={className} {...rest}>
			<div data-yp-nav-bg aria-hidden="true">
				<div data-yp-nav-bg-blur>
					{/* Four stacked layers of backdrop-blur, each masked to a
					 * narrower band, give a gradient-like blur intensity from top
					 * (heavily blurred) to bottom (sharp). */}
					<div data-stage="1" />
					<div data-stage="2" />
					<div data-stage="3" />
					<div data-stage="4" />
				</div>
			</div>

			<div data-yp-nav-row>
				<div data-yp-nav-logo>{logo}</div>
				{links ? <div data-yp-nav-center>{links}</div> : null}
				{right ? <div data-yp-nav-right>{right}</div> : null}
			</div>
		</header>
	);
}
