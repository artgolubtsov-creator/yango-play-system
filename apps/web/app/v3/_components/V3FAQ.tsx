"use client";

import {
	type CSSProperties,
	useEffect,
	useRef,
	useState,
} from "react";
import { useLang } from "../_i18n/LangContext";
import "./V3FAQ.css";

const ITEMS = [
	{ id: "when", q: "faq.q_when", a: "faq.a_when" },
	{ id: "country", q: "faq.q_country", a: "faq.a_country" },
	{ id: "gift", q: "faq.q_gift", a: "faq.a_gift" },
	{ id: "existing", q: "faq.q_existing", a: "faq.a_existing" },
	{ id: "payment", q: "faq.q_payment", a: "faq.a_payment" },
	{ id: "refund", q: "faq.q_refund", a: "faq.a_refund" },
	{ id: "broken", q: "faq.q_broken", a: "faq.a_broken" },
] as const;

export function V3FAQ() {
	const ref = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);
	const [openIds, setOpenIds] = useState<Set<string>>(new Set());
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

	const toggle = (id: string) => {
		setOpenIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};

	return (
		<section
			ref={ref}
			id="faq"
			className="v3-section v3-faq"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-shell v3-faq-shell">
				<header className="v3-faq-head">
					<h2 className="v3-h2 v3-faq-title">{t("faq.title")}</h2>
				</header>

				<div className="v3-faq-list">
					{ITEMS.map((it, i) => {
						const isOpen = openIds.has(it.id);
						return (
							<div
								key={it.id}
								className="v3-faq-item"
								data-open={isOpen ? "true" : "false"}
								style={{ "--v3-faq-i": i } as CSSProperties}
							>
								<button
									type="button"
									className="v3-faq-summary"
									aria-expanded={isOpen}
									aria-controls={`v3-faq-panel-${it.id}`}
									onClick={() => toggle(it.id)}
								>
									<span className="v3-faq-q">{t(it.q)}</span>
									<span className="v3-faq-toggle" aria-hidden>
										<span className="v3-faq-toggle-h" />
										<span className="v3-faq-toggle-v" />
									</span>
								</button>
								<div
									id={`v3-faq-panel-${it.id}`}
									className="v3-faq-answer"
									role="region"
									aria-hidden={!isOpen}
								>
									<div className="v3-faq-answer-inner">
										<p>{t(it.a)}</p>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
