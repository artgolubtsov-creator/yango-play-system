import type { HTMLAttributes, ReactNode } from "react";

export type TabSize = "desktop" | "touch";

export type TabItem = {
	href: string;
	label: ReactNode;
	active?: boolean;
};

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
	items: readonly TabItem[];
	size?: TabSize;
};

/**
 * Tabs — link-style horizontal tabs with a purple accent underline on the
 * active item. Sourced from Figma node 1:4114.
 *
 * Two sizes:
 *   desktop — h=48, font 18/22, gap 32
 *   touch   — h=34, font 15/18, gap 16
 *
 * Active link: white text, font weight 800 (xBold), purple underline
 * rendered via `inset 0px -2px 0px 0px var(--color-accent-primary)`
 * shadow so the underline tracks the link width.
 *
 * Not to be confused with `<SegmentedControl>` — that's the pill-shaped
 * tabs (filled background per cell) used inside content areas.
 */
export function Tabs({ items, size = "desktop", className, ...rest }: Props) {
	return (
		<nav data-yp-tabs data-size={size} className={className} {...rest}>
			{items.map((it, i) => (
				<a
					// biome-ignore lint/suspicious/noArrayIndexKey: items order is stable per render
					key={`${it.href}-${i}`}
					href={it.href}
					data-active={it.active || undefined}
					aria-current={it.active ? "page" : undefined}
				>
					{it.label}
				</a>
			))}
		</nav>
	);
}
