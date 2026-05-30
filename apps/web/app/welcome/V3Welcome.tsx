"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/app/_components/yango/Badge";
import { Button } from "@/app/_components/yango/Button";
import { useLang } from "../v3/_i18n/LangContext";
import "./V3Welcome.css";

type Props = {
	code: string;
	qrSvg: string;
	redeemUrl: string;
	plan: string | null;
};

const STEPS = ["step1", "step2", "step3"] as const;

function SparkMark({ size = 14 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden
		>
			<path d="M12 2 13.6 8.5 22 6.7 16.7 13l5.3 6.3-8.4-1.8L12 24l-1.6-6.5-8.4 1.8L7.3 13 2 6.7l8.4 1.8L12 2Z" />
		</svg>
	);
}

function CopyIcon({ done }: { done: boolean }) {
	if (done) {
		return (
			<svg
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.6"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden
			>
				<polyline points="20 6 9 17 4 12" />
			</svg>
		);
	}
	return (
		<svg
			width="18"
			height="18"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
		</svg>
	);
}

export function V3Welcome({ code, qrSvg, redeemUrl, plan }: Props) {
	const sectionRef = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);
	const [copied, setCopied] = useState(false);
	const { t } = useLang();

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setRevealed(true);
					io.disconnect();
				}
			},
			{ rootMargin: "0px 0px -5% 0px" },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(code);
		} catch {
			const el = document.querySelector(
				".v3-welcome-code-value",
			) as HTMLElement | null;
			if (el) {
				const range = document.createRange();
				range.selectNodeContents(el);
				const sel = window.getSelection();
				sel?.removeAllRanges();
				sel?.addRange(range);
			}
		}
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1800);
	}

	// Split on dashes so the code wraps only at segment boundaries, never
	// mid-token (which would surface accidental words like "REMIUM" mid-line).
	const codeSegments = code.split("-").map((seg, i, arr) => (i === arr.length - 1 ? seg : `${seg}-`));

	return (
		<section
			ref={sectionRef}
			className="v3-section v3-welcome"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-welcome-bg" aria-hidden />

			<div className="v3-shell v3-welcome-shell">
				<header className="v3-welcome-head">
					<div className="v3-welcome-badge-wrap">
						<Badge tone="accent">{t("welcome.also_sent")}</Badge>
					</div>
					<h1 className="v3-h2 v3-welcome-title">{t("welcome.title")}</h1>
					<p className="v3-welcome-sub v3-body-s">{t("welcome.sub")}</p>
				</header>

				{/* Ticket. The wrapper hosts the perforation cutouts as
				    ::before / ::after pseudos that sit on top of the inner
				    surface; the inner card carries the actual content. */}
				<div className="v3-welcome-ticket" aria-label="Activation pass">
					<span className="v3-welcome-ticket-notch v3-welcome-ticket-notch--start" aria-hidden />
					<span className="v3-welcome-ticket-notch v3-welcome-ticket-notch--end" aria-hidden />

					<div className="v3-welcome-ticket-main">
						<div className="v3-welcome-ticket-top">
							<span className="v3-welcome-ticket-brand">
								<SparkMark size={14} />
								<span>Yango Play</span>
								<span className="v3-welcome-ticket-dot" aria-hidden>·</span>
								<span className="v3-welcome-ticket-passlabel">
									{t("welcome.pass_label")}
								</span>
							</span>
							{plan && <span className="v3-welcome-ticket-plan">{plan}</span>}
						</div>

						<div className="v3-welcome-code-block">
							<span className="v3-welcome-code-label">
								{t("welcome.code_label")}
							</span>
							<span
								className="v3-welcome-code-value"
								aria-label={`Activation code ${code}`}
							>
								{(() => {
									let charIdx = 0;
									return codeSegments.map((segment, segIdx) => (
										<span
											// biome-ignore lint/suspicious/noArrayIndexKey: segment list is static, position is stable
											key={segIdx}
											className="v3-welcome-code-segment"
										>
											{segment.split("").map((ch) => {
												const i = charIdx++;
												return (
													<span
														// biome-ignore lint/suspicious/noArrayIndexKey: char position within stable code is fixed
														key={i}
														className="v3-welcome-code-char"
														style={{ animationDelay: `${i * 40}ms` }}
													>
														{ch}
													</span>
												);
											})}
										</span>
									));
								})()}
							</span>
						</div>

						<div className="v3-welcome-ticket-actions">
							<Button
								type="plus"
								size={48}
								onClick={() => {
									window.open(
										`${redeemUrl}?code=${encodeURIComponent(code)}`,
										"_blank",
										"noopener,noreferrer",
									);
								}}
							>
								{t("welcome.cta_open")}
							</Button>
							<button
								type="button"
								className="v3-welcome-copy"
								onClick={handleCopy}
								data-copied={copied ? "true" : "false"}
								aria-live="polite"
							>
								<span className="v3-welcome-copy-icon" aria-hidden>
									<CopyIcon done={copied} />
								</span>
								<span className="v3-welcome-copy-label">
									{copied ? t("welcome.copied") : t("welcome.copy")}
								</span>
							</button>
						</div>
					</div>

					<div
						className="v3-welcome-ticket-stub"
						aria-label={t("welcome.qr_label")}
					>
						<div
							className="v3-welcome-qr"
							/* biome-ignore lint/security/noDangerouslySetInnerHtml: server-rendered SVG */
							dangerouslySetInnerHTML={{ __html: qrSvg }}
							role="img"
							aria-label={t("welcome.qr_label")}
						/>
						<span className="v3-welcome-qr-label v3-small">
							{t("welcome.scan_to_activate")}
						</span>
					</div>
				</div>

				<section className="v3-welcome-steps">
					<h2 className="v3-h3 v3-welcome-steps-title">
						{t("welcome.steps_title")}
					</h2>
					<ol className="v3-welcome-steps-list">
						{STEPS.map((step, i) => (
							<li key={step} className="v3-welcome-step">
								<span className="v3-welcome-step-index" aria-hidden>
									{i + 1}
								</span>
								<div className="v3-welcome-step-body">
									<span className="v3-welcome-step-title">
										{t(`welcome.${step}_title`)}
									</span>
									<p className="v3-welcome-step-text v3-body-s">
										{t(`welcome.${step}_body`)}
									</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				<a
					className="v3-welcome-support v3-small"
					href="https://play.yango.com/support/en/contact-us/"
					target="_blank"
					rel="noopener noreferrer"
				>
					{t("welcome.cta_support")}
				</a>
			</div>
		</section>
	);
}
