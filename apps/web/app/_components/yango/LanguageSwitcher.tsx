import type { HTMLAttributes } from "react";
import "./LanguageSwitcher.css";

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
 * Two-way language pill (En / Ar). Sourced from Figma node 1:4055,
 * via Yango DS Navigation/LanguageSwitcher. Copied locally per v3
 * sandbox rule.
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
