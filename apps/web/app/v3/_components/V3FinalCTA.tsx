"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/app/_components/yango/Button";
import { useLang } from "../_i18n/LangContext";
import "./V3FinalCTA.css";

function scrollTo(id: string) {
	document
		.getElementById(id)
		?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function V3FinalCTA() {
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
			className="v3-section v3-final"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-final-bg" aria-hidden />
			<div className="v3-shell v3-final-shell">
				<h2 className="v3-h2 v3-final-title">{t("final.title")}</h2>
				<p className="v3-body-s v3-final-body">{t("final.body")}</p>
				<div className="v3-final-cta">
					<Button type="plus" size={60} onClick={() => scrollTo("plans")}>
						{t("final.cta")}
					</Button>
				</div>
				<p className="v3-small v3-final-small">{t("final.small")}</p>
			</div>
		</section>
	);
}
