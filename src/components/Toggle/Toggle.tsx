import { forwardRef, type InputHTMLAttributes } from "react";

export type ToggleSize = "small" | "medium";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
	size?: ToggleSize;
	label?: string;
};

/**
 * Toggle — switch input. Sourced from Figma node 6309:3553.
 *   medium: 56×32, knob 28, knob travels 24px
 *   small:  46×28, knob 24, knob travels 18px
 * Active fills with --color-accent-primary, inactive with a theme-safe
 * subtle gray. RTL is handled implicitly: knob translates `start → end`
 * along the writing direction.
 */
export const Toggle = forwardRef<HTMLInputElement, Props>(function Toggle(
	{
		size = "medium",
		label,
		className,
		checked,
		defaultChecked,
		disabled,
		style,
		...rest
	},
	ref,
) {
	return (
		<label
			data-yp-toggle
			data-size={size}
			data-disabled={disabled || undefined}
			className={className}
			style={style}
		>
			<input
				ref={ref}
				type="checkbox"
				role="switch"
				checked={checked}
				defaultChecked={defaultChecked}
				disabled={disabled}
				aria-label={label}
				{...rest}
			/>
			<span data-yp-toggle-track aria-hidden="true">
				<span data-yp-toggle-knob />
			</span>
			{label != null ? <span data-yp-toggle-label>{label}</span> : null}
		</label>
	);
});
