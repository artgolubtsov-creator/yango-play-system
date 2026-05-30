import { type ReactNode, useCallback, useEffect, useRef } from "react";
import { Icon } from "../Icon/Icon";

export type PopupAction = {
	label: ReactNode;
	onClick?: () => void;
	tone?: "accent" | "ghost";
};

type Props = {
	open: boolean;
	onClose: () => void;
	/** Full-bleed background image URL — the only visual layer behind the text. */
	bgSrc: string;
	title: ReactNode;
	subtitle?: ReactNode;
	primary?: PopupAction;
	secondary?: PopupAction;
	/** Close on backdrop click. Default true. */
	closeOnBackdrop?: boolean;
	/** Close on Esc. Default true (provided by <dialog>). */
};

/**
 * Popup — full-bleed modal dialog. Source: Figma 2:5079.
 *
 * Renders the native `<dialog>` element so we get focus trap, Esc handling,
 * body inert, and backdrop scrim for free. Layout: a cover image fills the
 * card, the title / subtitle / CTA stack sits at the bottom over a soft
 * dark gradient that keeps text legible regardless of the bg.
 *
 * Animation: scale 0.95 → 1 + opacity 0 → 1 over 200ms with Emil's strong
 * ease-out curve. Reverse on close (150ms).
 */
export function Popup({
	open,
	onClose,
	bgSrc,
	title,
	subtitle,
	primary,
	secondary,
	closeOnBackdrop = true,
}: Props) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) {
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	// Sync the user's `onClose` when the dialog is closed via Esc / API.
	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		const handler = () => onClose();
		dialog.addEventListener("close", handler);
		return () => dialog.removeEventListener("close", handler);
	}, [onClose]);

	const onBackdropClick = useCallback(
		(e: React.MouseEvent<HTMLDialogElement>) => {
			if (!closeOnBackdrop) return;
			// Native dialog clicks fire on the dialog element itself when the
			// click lands on the ::backdrop pseudo-element. The card content
			// stops propagation via its own click handler.
			if (e.target === e.currentTarget) onClose();
		},
		[closeOnBackdrop, onClose],
	);

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <dialog> handles Esc natively
		<dialog
			ref={ref}
			data-yp-popup
			onClick={onBackdropClick}
			onClose={onClose}
			aria-labelledby="yp-popup-title"
			aria-describedby={subtitle ? "yp-popup-subtitle" : undefined}
		>
			<div data-yp-popup-card>
				<img src={bgSrc} alt="" data-yp-popup-bg aria-hidden="true" />

				<button
					type="button"
					data-yp-popup-close
					onClick={onClose}
					aria-label="Close"
				>
					<Icon name="close" size={16} />
				</button>

				<div data-yp-popup-text>
					<h2 id="yp-popup-title" data-yp-popup-title>
						{title}
					</h2>
					{subtitle ? (
						<p id="yp-popup-subtitle" data-yp-popup-subtitle>
							{subtitle}
						</p>
					) : null}
				</div>

				{(primary || secondary) && (
					<div data-yp-popup-actions>
						{primary ? (
							<button
								type="button"
								data-yp-popup-action
								data-tone={primary.tone ?? "accent"}
								onClick={primary.onClick}
							>
								{primary.label}
							</button>
						) : null}
						{secondary ? (
							<button
								type="button"
								data-yp-popup-action
								data-tone={secondary.tone ?? "ghost"}
								onClick={secondary.onClick}
							>
								{secondary.label}
							</button>
						) : null}
					</div>
				)}
			</div>
		</dialog>
	);
}
