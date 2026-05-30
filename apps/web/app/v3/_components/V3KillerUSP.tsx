"use client";

import { useEffect, useRef, useState } from "react";
import { Top10Digit } from "@/app/_components/yango/Top10Digit";
import { useLang } from "../_i18n/LangContext";
import "./V3KillerUSP.css";

const POINTS = [
	{ rank: 1, labelKey: "usp.pay_once_label", bodyKey: "usp.pay_once_body" },
	{ rank: 2, labelKey: "usp.control_label", bodyKey: "usp.control_body" },
	{ rank: 3, labelKey: "usp.start_label", bodyKey: "usp.start_body" },
];

export function V3KillerUSP() {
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
			className="v3-section v3-killer-usp"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-shell">
				<header className="v3-killer-usp-head">
					<h2 className="v3-h2">
						{t("usp.title_a")}
						<br />
						{t("usp.title_b")}
					</h2>
				</header>

				<ul className="v3-killer-usp-grid">
					{POINTS.map((p) => (
						<li key={p.labelKey} className="v3-killer-usp-item">
							<span className="v3-killer-usp-digit" aria-hidden>
								<Top10Digit
									value={p.rank}
									type="condensed"
									tone="purple"
									fluid
									fit="natural"
								/>
							</span>
							<h3 className="v3-killer-usp-label text-display-m">
								{t(p.labelKey)}
							</h3>
							<p className="v3-killer-usp-body v3-body-s">{t(p.bodyKey)}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
