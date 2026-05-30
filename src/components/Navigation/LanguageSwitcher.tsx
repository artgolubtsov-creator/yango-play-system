import type { HTMLAttributes } from "react";

export type LangSwitcherSize = "desktop" | "touch";
export type LangValue = "en" | "ar";

export type LangOption = { value: LangValue; label: string };

const DEFAULT_OPTIONS: readonly LangOption[] = [
	{ value: "en", label: "Eng" },
	{ value: "ar", label: "العربية" },
] as const;

type Props = Omit<HTMLAttributes<HTMLDivElement>, "onChange"> & {
	value: LangValue;
	onChange: (v: LangValue) => void;
	size?: LangSwitcherSize;
	options?: readonly LangOption[];
};

/**
 * Two-way language pill (En / Ar). Sourced from Figma node 1:4055.
 * Desktop variant: h=32 / font 13/16 / px=8
 * Touch variant:   h=24 / font 11/14 / px=8
 *
 * Container has white-10 bg, active cell is solid white with black text.
 */
export function LanguageSwitcher({
	value,
	onChange,
	size = "desktop",
	options = DEFAULT_OPTIONS,
	className,
	...rest
}: Props) {
	return (
		<div
			data-yp-lang-switch
			data-size={size}
			role="radiogroup"
			aria-label="Language"
			className={className}
			{...rest}
		>
			{options.map((opt) => {
				const active = opt.value === value;
				return (
					<button
						key={opt.value}
						type="button"
						role="radio"
						aria-checked={active}
						data-active={active || undefined}
						onClick={() => onChange(opt.value)}
						dir={opt.value === "ar" ? "auto" : undefined}
					>
						{opt.label}
					</button>
				);
			})}
		</div>
	);
}
