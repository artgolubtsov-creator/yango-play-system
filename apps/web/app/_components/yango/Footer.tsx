import "./Footer.css";
import type { HTMLAttributes, ReactNode } from "react";

export type FooterVariant = "desktop" | "touch";

export type FooterLink = {
	label: ReactNode;
	href: string;
};

export type FooterColumn = {
	title: ReactNode;
	links: readonly FooterLink[];
};

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
	variant?: FooterVariant;
	columns: readonly FooterColumn[];
	/** Right-side slot (desktop) / bottom slot (touch) — typically social icons. */
	social?: ReactNode;
	/** Bottom row legal text — string or ReactNode. */
	legal: ReactNode;
};

/**
 * Site footer. Sources:
 *   desktop — Figma 1:5505 (3 link columns + social cluster, separator, legal)
 *   touch   — Figma 1:5585 (3 link columns stacked, social row, legal centered)
 *
 * Layout-only — pass `columns`, `social`, `legal`. Landings supply real links.
 * Surface is solid black per Figma (Dark/Surface/Background Static).
 */
export function Footer({
	variant = "desktop",
	columns,
	social,
	legal,
	className,
	...rest
}: Props) {
	return (
		<footer
			data-yp-footer
			data-variant={variant}
			className={className}
			{...rest}
		>
			<div data-yp-footer-contact>
				{variant === "touch" ? (
					<div data-yp-footer-sep-top aria-hidden="true" />
				) : null}

				<div data-yp-footer-wrapper>
					{columns.map((col, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: columns order is stable per render
						<div data-yp-footer-col key={i}>
							<p data-yp-footer-col-title>{col.title}</p>
							{col.links.map((link, j) => (
								<a
									// biome-ignore lint/suspicious/noArrayIndexKey: items order is stable per render
									key={`${link.href}-${j}`}
									href={link.href}
									data-yp-footer-link
								>
									{link.label}
								</a>
							))}
						</div>
					))}

					{variant === "desktop" && social ? (
						<div data-yp-footer-social>{social}</div>
					) : null}
				</div>

				{variant === "desktop" ? (
					<div data-yp-footer-sep aria-hidden="true" />
				) : null}
			</div>

			{variant === "touch" && social ? (
				<div data-yp-footer-social-row>{social}</div>
			) : null}

			<div data-yp-footer-legal>{legal}</div>
		</footer>
	);
}
