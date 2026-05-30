"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/app/_components/yango/Badge";
import { useLang } from "../_i18n/LangContext";
import "./V3Reviews.css";

type Source = "social" | "store";

type Review = {
	id: string;
	author: string;
	source: Source;
	text: { en: string; ar: string };
};

const REVIEWS: Review[] = [
	{
		id: "fatma",
		author: "Fatma Rashid",
		source: "social",
		text: {
			en: "Honestly, this year Yango Play has some seriously great shows.",
			ar: "بصراحه Yango Play مبدعين، سلسلة مسلسلات عجبه.",
		},
	},
	{
		id: "yousef",
		author: "Yousef",
		source: "social",
		text: {
			en: "I swear this app is the best — amazing content with great quality. One of the best streaming apps, and I recommend it.",
			ar: "أقسم بالله أحسن تطبيق وفيه عروض رهيبة وجودة ما شاء الله. أحسن تطبيق وأنصحكم بيه.",
		},
	},
	{
		id: "eleen",
		author: "ELEEN",
		source: "social",
		text: {
			en: "Truly amazing and literally has everything. Honestly the best app I've ever used. Huge thanks to everyone who created it.",
			ar: "تحفة جداً وفيه كل حاجة. Yango Play بجد أحسن برنامج شفته، شكر كبير لكل اللي عملوه.",
		},
	},
	{
		id: "adam",
		author: "Adam",
		source: "social",
		text: {
			en: "We've been subscribed for a month now, and it's honestly amazing — especially Al Sada Al Afadel.",
			ar: "مشتركين بقالنا شهر و بجد روعة، خاصة فيلم السادة الأفاضل.",
		},
	},
	{
		id: "mostafa",
		author: "Mostafa Ahmed",
		source: "social",
		text: {
			en: "One of the best platforms in the Arab world, with a respectful and professional vibe.",
			ar: "أحلى منصة في الوطن العربي وناس محترمة.",
		},
	},
	{
		id: "saif",
		author: "Saif Hassan",
		source: "social",
		text: {
			en: "The best platform ever.",
			ar: "أحلى منصة.",
		},
	},
	{
		id: "thomasina",
		author: "Thomasina Paula",
		source: "store",
		text: {
			en: "Prime Video who? This app drops new episodes faster than my ex dropped me. Jk — the content updates are legit fire.",
			ar: "Prime Video مين؟ التطبيق ده بينزل حلقات جديدة أسرع من خطوبتي اللي فشلت. مزحة — التحديثات بجد نار.",
		},
	},
	{
		id: "waqas",
		author: "waqas salvatore",
		source: "store",
		text: {
			en: "The Yango × Crunchyroll bundle has been amazing. The video player is pretty good too.",
			ar: "كومبو Yango و Crunchyroll — صفقة الباقتين سوا كانت رائعة. ومشغّل الفيديو شغال تمام.",
		},
	},
	{
		id: "yahia",
		author: "Yahia5098",
		source: "store",
		text: {
			en: "Great app! Yango Play, you deserve 5 stars. No ads. Very fast. Lots of great movies and series.",
			ar: "تطبيق رائع! Yango Play تستحقوا 5 نجوم. بدون إعلانات، سريع جداً، وفيه أفلام ومسلسلات كتير.",
		},
	},
	{
		id: "eid",
		author: "Eid Gomaa",
		source: "store",
		text: {
			en: "Almost always on the app — the Crunchyroll partnership means the amount of anime is crazy. Can't get enough.",
			ar: "تقريباً طول الوقت على التطبيق — شراكة Crunchyroll معناها كم رهيب من الأنمي. مش بشبع.",
		},
	},
	{
		id: "ibt1",
		author: "@ibt1_",
		source: "social",
		text: {
			en: "Very professional. The app has a great, well-thought-out design, and the support team is excellent — fast and responsive.",
			ar: "محترف جداً. التطبيق تصميمه مدروس، والدعم ممتاز — سريع ومتعاون ويرد على الاستفسارات.",
		},
	},
	{
		id: "kathie",
		author: "KathieQTR",
		source: "store",
		text: {
			en: "Excellent and diverse, with new artists and fresh series. Modern Egyptian style, far from clichés.",
			ar: "ممتاز ومتنوع، فنانين جدد وسيناريوهات حلوة. نمط مصري معاصر بعيد عن الكليشيهات.",
		},
	},
];

type Lang = "en" | "ar";

function ReviewCard({
	review,
	lang,
	sourceLabel,
}: {
	review: Review;
	lang: Lang;
	sourceLabel: string;
}) {
	return (
		<article className="v3-reviews-card">
			<header className="v3-reviews-card-head">
				<img
					className="v3-reviews-avatar"
					src={`/v3/avatars/${review.id}.jpg`}
					alt=""
					width={40}
					height={40}
					loading="lazy"
					decoding="async"
				/>
				<span className="v3-reviews-id">
					<span className="v3-reviews-author">{review.author}</span>
					<span className="v3-reviews-source">
						<Badge tone="secondary">{sourceLabel}</Badge>
					</span>
				</span>
			</header>
			<p className="v3-reviews-quote">{review.text[lang]}</p>
		</article>
	);
}

export function V3Reviews() {
	const ref = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);
	const { lang, t } = useLang();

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

	const row1 = REVIEWS.slice(0, 6);
	const row2 = REVIEWS.slice(6);

	const sourceLabel = (s: Source) =>
		t(s === "social" ? "reviews.source_social" : "reviews.source_store");

	return (
		<section
			ref={ref}
			className="v3-section v3-reviews"
			data-revealed={revealed ? "true" : "false"}
		>
			<div className="v3-reviews-bg" aria-hidden />

			<div className="v3-shell relative">
				<header className="v3-reviews-head">
					<h2 className="v3-h2">{t("reviews.title")}</h2>
					<p className="v3-reviews-sub v3-body-s">{t("reviews.sub")}</p>
				</header>
			</div>

			<div className="v3-reviews-marquee" aria-hidden={false}>
				<div className="v3-reviews-row" data-direction="left">
					<div className="v3-reviews-track">
						{[...row1, ...row1].map((r, i) => (
							<ReviewCard
								key={`r1-${r.id}-${i}`}
								review={r}
								lang={lang}
								sourceLabel={sourceLabel(r.source)}
							/>
						))}
					</div>
				</div>
				<div className="v3-reviews-row" data-direction="right">
					<div className="v3-reviews-track">
						{[...row2, ...row2].map((r, i) => (
							<ReviewCard
								key={`r2-${r.id}-${i}`}
								review={r}
								lang={lang}
								sourceLabel={sourceLabel(r.source)}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
