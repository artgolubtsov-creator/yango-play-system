import "./Button.css";
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export type ButtonType =
	| "accent"
	| "primary"
	| "secondary"
	| "ghost"
	| "ghost-secondary"
	| "plus";
export type ButtonSize = 24 | 32 | 40 | 44 | 48 | 52 | 60;

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
	type?: ButtonType;
	size?: ButtonSize;
	leadingIcon?: IconName;
	trailingIcon?: IconName;
	iconOnly?: IconName;
	loading?: boolean;
	htmlType?: "button" | "submit" | "reset";
	children?: ReactNode;
};

/**
 * Per-size box specs sourced 1:1 from Figma node 4373:224 ("primitives / buttons").
 * pxGap is the icon↔label spacing, iconPx the icon's render size.
 */
const SIZE_SPEC: Record<
	ButtonSize,
	{
		h: number;
		px: number;
		py: number;
		gap: number;
		font: number;
		lh: number;
		iconPx: number;
	}
> = {
	24: { h: 24, px: 12, py: 5, gap: 4, font: 11, lh: 14, iconPx: 12 },
	32: { h: 32, px: 16, py: 8, gap: 6, font: 13, lh: 16, iconPx: 16 },
	40: { h: 40, px: 20, py: 10, gap: 6, font: 15, lh: 20, iconPx: 20 },
	44: { h: 44, px: 22, py: 12, gap: 6, font: 15, lh: 20, iconPx: 20 },
	48: { h: 48, px: 24, py: 14, gap: 6, font: 15, lh: 20, iconPx: 24 },
	52: { h: 52, px: 26, py: 16, gap: 8, font: 16, lh: 20, iconPx: 24 },
	60: { h: 60, px: 28, py: 18, gap: 8, font: 18, lh: 22, iconPx: 24 },
};

function Spinner({ size }: { size: number }) {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			style={{ display: "block", animation: "yp-spin 0.8s linear infinite" }}
			aria-hidden="true"
		>
			<circle
				cx="12"
				cy="12"
				r="9"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.5"
				strokeLinecap="round"
				strokeDasharray="56.55"
				strokeDashoffset="40"
				opacity="0.9"
			/>
		</svg>
	);
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
	{
		type = "accent",
		size = 44,
		leadingIcon,
		trailingIcon,
		iconOnly,
		loading = false,
		disabled,
		htmlType = "button",
		children,
		className,
		style,
		...rest
	},
	ref,
) {
	const spec = SIZE_SPEC[size];
	const isIconOnly = iconOnly != null;
	const px = isIconOnly ? spec.py : spec.px;

	return (
		<button
			ref={ref}
			type={htmlType}
			data-yp-button
			data-type={type}
			data-loading={loading || undefined}
			disabled={disabled || loading}
			aria-busy={loading || undefined}
			className={className}
			style={{
				height: spec.h,
				paddingInline: px,
				gap: spec.gap,
				fontSize: spec.font,
				lineHeight: `${spec.lh}px`,
				...style,
			}}
			{...rest}
		>
			{loading ? (
				<Spinner size={spec.iconPx} />
			) : isIconOnly ? (
				<Icon name={iconOnly} size={spec.iconPx} />
			) : (
				<>
					{leadingIcon ? <Icon name={leadingIcon} size={spec.iconPx} /> : null}
					{children != null ? (
						<span data-yp-button-label>{children}</span>
					) : null}
					{trailingIcon ? (
						<Icon name={trailingIcon} size={spec.iconPx} />
					) : null}
				</>
			)}
		</button>
	);
});
