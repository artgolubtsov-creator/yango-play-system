"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../_i18n/LangContext";
import "./V3HowItWorks.css";

const STEPS = [
	{ verbKey: "how.buy_verb", bodyKey: "how.buy_body" },
	{ verbKey: "how.redeem_verb", bodyKey: "how.redeem_body" },
	{ verbKey: "how.watch_verb", bodyKey: "how.watch_body" },
];

export function V3HowItWorks() {
	const ref = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);
	const { t } = useLang();

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setRevealed(true);
					io.disconnect();
				}
			},
			{ rootMargin: "0px 0px -10% 0px" },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<section
			ref={ref}
			id="how"
			className="v3-section v3-how"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-shell">
				<header className="v3-how-head">
					<h2 className="v3-h2">{t("how.title")}</h2>
					<p className="v3-how-sub v3-body-s">{t("how.sub")}</p>
				</header>

				<div className="v3-how-mockup" aria-hidden>
					<img
						src="/v3/devices/tv.png"
						alt=""
						className="v3-how-device v3-how-device-tv"
					/>
					<img
						src="/v3/devices/phone.png"
						alt=""
						className="v3-how-device v3-how-device-phone"
					/>
				</div>

				<ol className="v3-how-steps">
					{STEPS.map((s) => (
						<li key={s.verbKey} className="v3-how-step">
							<h3 className="v3-how-step-verb text-display-m">
								{t(s.verbKey)}
							</h3>
							<p className="v3-how-step-body v3-body-s">{t(s.bodyKey)}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
