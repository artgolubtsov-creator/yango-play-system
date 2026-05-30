"use client";

import { useLang } from "../_i18n/LangContext";
import "./V3Footer.css";

type Col = {
	headingKey: string;
	items: Array<{ labelKey: string; href: string }>;
};

const COLS: Col[] = [
	{
		headingKey: "footer.col_watch",
		items: [
			{ labelKey: "footer.watch_new", href: "https://play.yango.com/movies/selection/2507" },
			{ labelKey: "footer.watch_must", href: "https://play.yango.com/movies/selection/2668" },
			{ labelKey: "footer.watch_favorites", href: "https://play.yango.com/movies/selection/3329" },
			{ labelKey: "footer.watch_recent", href: "https://play.yango.com/movies/selection/2710" },
			{ labelKey: "footer.watch_binge", href: "https://play.yango.com/movies/selection/3209" },
			{ labelKey: "footer.watch_only", href: "https://play.yango.com/movies/selection/3464" },
			{ labelKey: "footer.watch_egypt", href: "https://play.yango.com/movies/selection/2513" },
			{ labelKey: "footer.watch_best", href: "https://play.yango.com/special/best-selections" },
		],
	},
	{
		headingKey: "footer.col_also",
		items: [
			{ labelKey: "footer.also_yasmina", href: "https://yasmina.yango.com" },
			{ labelKey: "footer.also_music", href: "https://music.yango.com" },
		],
	},
	{
		headingKey: "footer.col_other",
		items: [
			{ labelKey: "footer.other_promo", href: "https://play.yango.com/en/gift" },
			{ labelKey: "footer.other_support", href: "https://play.yango.com/support/en/contact-us/" },
			{ labelKey: "footer.other_agreement", href: "https://yango.com/legal/uae_yango_play_conditions/" },
		],
	},
];

const SOCIALS: Array<{ label: string; href: string; icon: "facebook" | "instagram" | "tiktok" }> = [
	{ label: "Facebook", href: "https://www.facebook.com/yangoplay", icon: "facebook" },
	{ label: "Instagram", href: "https://www.instagram.com/yangoplay", icon: "instagram" },
	{ label: "TikTok", href: "https://www.tiktok.com/@yangoplay", icon: "tiktok" },
];

function SocialIcon({ name }: { name: "facebook" | "instagram" | "tiktok" }) {
	if (name === "facebook") {
		return (
			<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
				<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.88h2.77l-.44 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z" />
			</svg>
		);
	}
	if (name === "instagram") {
		return (
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
				<rect x="3" y="3" width="18" height="18" rx="5" />
				<circle cx="12" cy="12" r="4" />
				<circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
			</svg>
		);
	}
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
			<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.06A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.93a8.16 8.16 0 0 0 4.77 1.52V7a4.86 4.86 0 0 1-1.84-.31z" />
		</svg>
	);
}

export function V3Footer() {
	const { t } = useLang();

	return (
		<footer className="v3-footer">
			<div className="v3-shell v3-footer-inner">
				<div className="v3-footer-top">
					<div className="v3-footer-grid">
						{COLS.map((col) => (
							<div key={col.headingKey} className="v3-footer-col">
								<h4 className="v3-footer-heading">{t(col.headingKey)}</h4>
								<ul className="v3-footer-links">
									{col.items.map((it) => (
										<li key={it.labelKey}>
											<a
												href={it.href}
												className="v3-footer-link"
												target={it.href.startsWith("http") ? "_blank" : undefined}
												rel={it.href.startsWith("http") ? "noopener noreferrer" : undefined}
											>
												{t(it.labelKey)}
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>

					<div className="v3-footer-socials" aria-label="Social media">
						{SOCIALS.map((s) => (
							<a
								key={s.label}
								href={s.href}
								className="v3-footer-social"
								aria-label={s.label}
								target="_blank"
								rel="noopener noreferrer"
							>
								<SocialIcon name={s.icon} />
							</a>
						))}
					</div>
				</div>

				<div className="v3-footer-rule" />

				<div className="v3-footer-bottom v3-small">
					<span>{t("footer.copyright")}</span>
				</div>
			</div>
		</footer>
	);
}
