import "./SegmentedControl.css";
import { type ReactNode, useId } from "react";

export type SegmentedItem<V extends string = string> = {
	value: V;
	label: ReactNode;
	disabled?: boolean;
};

type Props<V extends string> = {
	items: readonly SegmentedItem<V>[];
	value: V;
	onChange: (value: V) => void;
	"aria-label"?: string;
	className?: string;
};

/**
 * SegmentedControl — pill-style tab strip with a single active cell on a
 * filled background. Sourced from Figma node 6234:3570.
 *
 * Container: row of cells, gap 8. Each cell h=40, px=16, radius=8, font
 * 15/20 (active=Bold/700, inactive=Medium/500). Active cell flips to the
 * inverted surface, inactive cells sit on the dark "extra" button surface.
 *
 * Distinct from `<Tabs>` — that's the link-style nav tabs with a purple
 * underline (Figma 1:4114) used inside `<Navigation>`.
 */
export function SegmentedControl<V extends string>({
	items,
	value,
	onChange,
	"aria-label": ariaLabel,
	className,
}: Props<V>) {
	const groupId = useId();
	return (
		<div
			role="tablist"
			aria-label={ariaLabel}
			data-yp-segmented
			className={className}
		>
			{items.map((it) => {
				const active = it.value === value;
				return (
					<button
						key={it.value}
						type="button"
						role="tab"
						aria-selected={active}
						aria-controls={`${groupId}-${it.value}`}
						tabIndex={active ? 0 : -1}
						disabled={it.disabled}
						data-yp-segmented-cell
						data-active={active || undefined}
						onClick={() => onChange(it.value)}
						onKeyDown={(e) => {
							if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
								e.preventDefault();
								const i = items.findIndex((x) => x.value === value);
								const dir = e.key === "ArrowRight" ? 1 : -1;
								for (let step = 1; step <= items.length; step++) {
									const next =
										items[(i + dir * step + items.length) % items.length];
									if (next && !next.disabled) {
										onChange(next.value);
										break;
									}
								}
							}
						}}
					>
						{it.label}
					</button>
				);
			})}
		</div>
	);
}
