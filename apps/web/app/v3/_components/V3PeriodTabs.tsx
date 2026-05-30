"use client";

import type { CSSProperties, ReactNode } from "react";
import "./V3PeriodTabs.css";

export type V3PeriodTabItem<V extends string> = {
	value: V;
	label: ReactNode;
	discount?: string;
};

type Props<V extends string> = {
	items: ReadonlyArray<V3PeriodTabItem<V>>;
	value: V;
	onChange: (next: V) => void;
	"aria-label"?: string;
};

export function V3PeriodTabs<V extends string>({
	items,
	value,
	onChange,
	"aria-label": ariaLabel,
}: Props<V>) {
	const activeIndex = Math.max(
		0,
		items.findIndex((it) => it.value === value),
	);
	return (
		<div
			role="tablist"
			aria-label={ariaLabel}
			className="v3-period-tabs"
			style={
				{
					"--tab-count": items.length,
					"--active-index": activeIndex,
				} as CSSProperties
			}
		>
			{items.map((it) => {
				const selected = it.value === value;
				return (
					<button
						key={it.value}
						type="button"
						role="tab"
						aria-selected={selected}
						className="v3-period-tab"
						onClick={() => onChange(it.value)}
					>
						<span>{it.label}</span>
						{it.discount && (
							<span className="v3-period-tab-discount">{it.discount}</span>
						)}
					</button>
				);
			})}
		</div>
	);
}
