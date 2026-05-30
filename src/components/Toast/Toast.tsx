import {
	type CSSProperties,
	type HTMLAttributes,
	type ReactNode,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { Button } from "../Button/Button";
import { Icon, type IconName } from "../Icon/Icon";
import "./Toast.css";

export type ToastHelper = "none" | "icon" | "cover" | "yasmina";

type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "title"> & {
	/** Single-line (max 2 lines) message. Renders as 13/16 medium white. */
	message: ReactNode;
	/** Leading content kind. Determines padding and what slot to render. */
	helper?: ToastHelper;
	/** Icon name when `helper="icon"`. From design-system catalog. */
	icon?: IconName;
	/** Square cover URL when `helper="cover"`. Rendered at 32×32 rotated 6°. */
	cover?: string;
	/** Avatar/character image when `helper="yasmina"`. 83×83, overlaps the start edge. */
	avatar?: string;
	/**
	 * Trailing action button. When provided, the chevron-pill button shows;
	 * `onClick` fires on press. Defaults to `arrow-forward`.
	 */
	action?: { icon?: IconName; label?: string; onClick?: () => void };
};

/**
 * Toast — pill-shaped status notification. Figma 10:9130.
 *
 * Variants are driven by `helper` (none / icon / cover / yasmina) crossed
 * with the optional `action` (chevron pill on the trailing edge). RTL is
 * handled via CSS logical properties — pass `dir="rtl"` to the parent or to
 * the toast itself and the layout mirrors automatically.
 *
 * The component is purely presentational; entry/exit animation, auto-dismiss
 * and stacking live in `ToastViewport` / `useToast`.
 */
export function Toast({
	message,
	helper = "none",
	icon,
	cover,
	avatar,
	action,
	className,
	style,
	...rest
}: Props) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [isRtl, setIsRtl] = useState(false);
	useLayoutEffect(() => {
		if (!rootRef.current) return;
		setIsRtl(
			getComputedStyle(rootRef.current).direction === "rtl",
		);
	}, []);

	const hasButton = action != null;
	// Default arrow flips with reading direction — use the catalog's
	// `arrow-back` glyph (ru: "Назад") in RTL instead of mirroring the LTR
	// one in CSS, so we ship the icon the design system already provides.
	const defaultArrow: IconName = isRtl ? "arrow-back" : "arrow-forward";
	const actionIcon: IconName = action?.icon ?? defaultArrow;

	return (
		<div
			ref={rootRef}
			data-yp-toast
			data-helper={helper}
			data-button={hasButton ? "on" : "off"}
			role="status"
			aria-live="polite"
			className={className}
			style={style as CSSProperties}
			{...rest}
		>
			{helper === "yasmina" && avatar && (
				<img
					data-yp-toast-yasmina
					src={avatar}
					alt=""
					draggable={false}
					aria-hidden="true"
				/>
			)}

			{helper === "icon" && icon && (
				<span data-yp-toast-leading aria-hidden="true">
					<Icon name={icon} size={24} />
				</span>
			)}

			{helper === "cover" && cover && (
				<span data-yp-toast-cover aria-hidden="true">
					<img src={cover} alt="" draggable={false} />
				</span>
			)}

			<p data-yp-toast-message>{message}</p>

			{hasButton && (
				<Button
					data-yp-toast-action
					type="secondary"
					size={32}
					iconOnly={actionIcon}
					aria-label={action.label ?? "Open"}
					onClick={action.onClick}
				/>
			)}
		</div>
	);
}
