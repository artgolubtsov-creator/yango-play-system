/**
 * Yango Play landing translations.
 * Source of truth: translateplease/docs/yango-play-ui-tone-of-voice.md.
 *
 * Rules applied:
 * - Brand names ("Yango Play", "Yango Plus", "Crunchyroll", "Apple Pay",
 *   "Tabby") stay in Latin even in AR.
 * - Imperatives on CTAs (شاهد, ابدأ, اشترك).
 * - موجود / متاح for factual benefits — never بانتظارك.
 * - Western numerals everywhere.
 * - No trailing periods on single-line micro-copy / buttons / tabs.
 * - Movie titles + descriptions left in their original (catalog
 *   metadata is the source of truth).
 */

export type Lang = "en" | "ar";

export const translations = {
	header: {
		nav_plans: { en: "Plans", ar: "الخطط" },
		nav_how: { en: "How it works", ar: "كيف يعمل" },
		nav_faq: { en: "FAQ", ar: "الأسئلة الشائعة" },
		cta: { en: "Get Yango Play", ar: "احصل على Yango Play" },
	},
	hero: {
		title_a: { en: "Get your Yango Play", ar: "احصل على Yango Play" },
		title_b: {
			en: "— movies, music and anime",
			ar: "— أفلام، موسيقى وأنمي",
		},
		body: {
			en: "One pass for movies, series, anime and music. No card saved and no auto-renewal",
			ar: "اشتراك واحد للأفلام والمسلسلات والأنمي والموسيقى. بدون حفظ البطاقة وبدون تجديد تلقائي",
		},
		cta: { en: "Get Yango Play", ar: "احصل على Yango Play" },
	},
	carousel: {
		title: { en: "Trending Now", ar: "الأكثر مشاهدة الآن" },
	},
	usp: {
		title_a: {
			en: "Premium entertainment",
			ar: "ترفيه متميز",
		},
		title_b: {
			en: "Zero subscription pressure",
			ar: "بدون ضغط الاشتراكات",
		},
		pay_once_label: { en: "Pay once", ar: "ادفع مرة واحدة" },
		pay_once_body: {
			en: "One clean payment. No saved card, no recurring billing, no follow-up charge",
			ar: "دفعة واحدة واضحة. بدون حفظ البطاقة، بدون فواتير متكررة، وبدون رسوم إضافية",
		},
		control_label: { en: "Stay in control", ar: "السيطرة بين يديك" },
		control_body: {
			en: "Access runs for the duration you choose. When it's over, you decide if and when to come back",
			ar: "اشتراكك يمتد للمدة التي تختارها. وعند انتهائه، أنت تقرر متى تعود",
		},
		start_label: { en: "Start in minutes", ar: "ابدأ خلال دقائق" },
		start_body: {
			en: "Pay with card, Apple Pay, or Tabby. Activate on any device and start streaming",
			ar: "ادفع بالبطاقة، Apple Pay، أو Tabby. فعّل على أي جهاز وابدأ المشاهدة",
		},
	},
	how: {
		title: { en: "Buy, redeem, watch", ar: "اشترِ، فعّل، شاهد" },
		sub: {
			en: "From checkout to streaming in minutes. No saved card, no auto-renewal",
			ar: "من الشراء إلى المشاهدة خلال دقائق. بدون حفظ البطاقة، بدون تجديد تلقائي",
		},
		buy_verb: { en: "Buy", ar: "اشترِ" },
		buy_body: {
			en: "Pay with Card, Apple Pay, or Tabby. One secure payment",
			ar: "ادفع بالبطاقة، Apple Pay، أو Tabby. دفعة واحدة آمنة",
		},
		redeem_verb: { en: "Redeem", ar: "فعّل" },
		redeem_body: {
			en: "Your code lands in email and WhatsApp in minutes",
			ar: "يصلك الكود على البريد و WhatsApp خلال دقائق",
		},
		watch_verb: { en: "Watch", ar: "شاهد" },
		watch_body: {
			en: "Stream on phone, tablet, smart TV, or the web",
			ar: "شاهد على الهاتف، الجهاز اللوحي، التلفزيون الذكي، أو الويب",
		},
	},
	paywall: {
		title: { en: "Choose your plan", ar: "اختر خطتك" },
		tab_1m: { en: "1 month", ar: "شهر واحد" },
		tab_6m: { en: "6 months", ar: "6 أشهر" },
		tab_12m: { en: "12 months", ar: "12 شهرًا" },
		most_popular: { en: "Most popular", ar: "الأكثر طلبًا" },
		per_month_prefix: { en: "≈", ar: "≈" },
		per_month_suffix: { en: "/ month", ar: "/ شهر" },
		unavailable: { en: "Not in this duration", ar: "غير متاح بهذه المدة" },
		cta_basic: { en: "Get Basic", ar: "احصل على Basic" },
		cta_premium: { en: "Get Premium", ar: "احصل على Premium" },
		cta_crunchyroll: {
			en: "Get Crunchyroll Bundle",
			ar: "احصل على باقة Crunchyroll",
		},
		fine_print: {
			en: "Prices include 5% VAT applied at checkout. Codes are tied to the country of purchase and non-transferable across regions",
			ar: "تشمل الأسعار ضريبة القيمة المضافة 5% تُحتسب عند الدفع. الأكواد مرتبطة ببلد الشراء وغير قابلة للتحويل بين المناطق",
		},
		basic_b1: {
			en: "Movies, series, and live TV",
			ar: "أفلام، مسلسلات، وتلفزيون مباشر",
		},
		basic_b2: { en: "Yango Music access included", ar: "Yango Music متاح" },
		basic_b3: { en: "Yango rides cashback", ar: "كاش باك على رحلات Yango موجود" },
		basic_b4: {
			en: "Stream on phone, tablet, smart TV, and web",
			ar: "شاهد على الهاتف، الجهاز اللوحي، التلفزيون الذكي، والويب",
		},
		basic_b5: { en: "2 Devices", ar: "جهازان" },
		prem_b1: {
			en: "Everything in Yango Plus Basic",
			ar: "كل ما في Yango Plus Basic",
		},
		prem_b2: { en: "Anime included", ar: "الأنمي متاح" },
		prem_b3: {
			en: "Early premieres and 4K streams",
			ar: "عروض مبكرة وبث بدقة 4K",
		},
		prem_b4: { en: "4 Devices", ar: "4 أجهزة" },
		crun_b1: { en: "All Yango Play features", ar: "كل مزايا Yango Play" },
		crun_b2: {
			en: "Ad-free anime catalog (Crunchyroll library)",
			ar: "مكتبة أنمي بدون إعلانات (مكتبة Crunchyroll)",
		},
	},
	top5: {
		title: { en: "What to watch first?", ar: "ابدأ بأي شيء؟" },
		sub: {
			en: "Editor's picks across drama, anime, sports, and live TV",
			ar: "اختيارات المحررين من الدراما والأنمي والرياضة والبث المباشر",
		},
	},
	reviews: {
		title: {
			en: "Loved across MENA",
			ar: "محبوب في الشرق الأوسط وشمال أفريقيا",
		},
		sub: {
			en: "Real words from viewers — across social media and the app stores",
			ar: "كلام حقيقي من المشاهدين — على السوشيال ميديا ومتاجر التطبيقات",
		},
		source_social: { en: "Social", ar: "سوشيال" },
		source_store: { en: "App Store", ar: "متجر التطبيقات" },
	},
	dialog: {
		get_started: { en: "Get Started", ar: "ابدأ الآن" },
		close: { en: "Close", ar: "إغلاق" },
	},
	faq: {
		title: { en: "Got questions?", ar: "هل لديك أسئلة؟" },
		q_when: { en: "When will I receive my access?", ar: "متى يصلني الاشتراك؟" },
		a_when: {
			en: "Most orders activate within minutes after payment. We send the activation code by email and WhatsApp, and it also appears on the order success page",
			ar: "تُفعَّل معظم الطلبات خلال دقائق بعد الدفع. يصلك كود التفعيل على البريد الإلكتروني و WhatsApp، ويظهر أيضًا على صفحة تأكيد الطلب",
		},
		q_country: { en: "Can I use this in another country?", ar: "هل يمكنني استخدام الاشتراك في بلد آخر؟" },
		a_country: {
			en: "No. Your subscription is tied to the country selected at checkout. A UAE pass only works on Yango Play accounts registered in the UAE",
			ar: "لا. الاشتراك مرتبط بالبلد المحدد عند الدفع. باقة الإمارات تعمل فقط مع حسابات Yango Play المسجَّلة في الإمارات",
		},
		q_gift: { en: "Can I buy this as a gift?", ar: "هل يمكنني شراء الاشتراك كهدية؟" },
		a_gift: {
			en: "Yes. Buy the pass, then forward the activation email or WhatsApp message to the recipient. They redeem it on their own Yango Play account",
			ar: "نعم. اشترِ الباقة، ثم أعد توجيه بريد التفعيل أو رسالة WhatsApp إلى المُهدى إليه. يقوم بتفعيلها على حسابه في Yango Play",
		},
		q_existing: { en: "Can existing subscribers use a gift?", ar: "هل يمكن للمشتركين الحاليين استخدام كود الهدية؟" },
		a_existing: {
			en: "Yes. If you have an active subscription, the new duration is added to your account and starts after your current term ends. If your subscription has lapsed, the gift reactivates it immediately",
			ar: "نعم. إذا كان اشتراكك فعّالًا، تُضاف المدة الجديدة إلى حسابك وتبدأ بعد انتهاء اشتراكك الحالي. وإذا انتهى اشتراكك، تعيد الهدية تفعيله فورًا",
		},
		q_payment: { en: "Which payment methods are accepted?", ar: "ما طرق الدفع المتاحة؟" },
		a_payment: {
			en: "Visa, Mastercard, American Express, and Apple Pay in all supported countries. Tabby is available in the UAE only",
			ar: "نقبل Visa و Mastercard و American Express و Apple Pay في جميع البلدان المدعومة. Tabby متاح في الإمارات فقط",
		},
		q_refund: { en: "Can I get a refund?", ar: "هل يمكنني استرداد المبلغ؟" },
		a_refund: {
			en: "Yes — within 14 days, as long as the code hasn't been activated. Once activated, a subscription can't be refunded",
			ar: "نعم — خلال 14 يومًا، طالما لم يُفعَّل الكود. بعد التفعيل لا يمكن استرداد الاشتراك",
		},
		q_broken: { en: "What if it doesn't work?", ar: "ماذا لو لم يعمل الكود؟" },
		a_broken: {
			en: "Contact support with your order number, the code, a screenshot of the error if available, and the device or app version. We'll fix it or send a replacement",
			ar: "تواصل مع الدعم وأرفق رقم الطلب، الكود، لقطة شاشة للخطأ إن وُجدت، والجهاز أو إصدار التطبيق. سنحل المشكلة أو نُرسل بديلًا",
		},
	},
	final: {
		title: { en: "Ready to watch?", ar: "جاهز للمشاهدة؟" },
		body: {
			en: "One pass, one payment. Unlock movies, series, anime, and music in minutes",
			ar: "اشتراك واحد، دفعة واحدة. افتح الأفلام والمسلسلات والأنمي والموسيقى خلال دقائق",
		},
		cta: { en: "Get Yango Play", ar: "احصل على Yango Play" },
		small: {
			en: "Secure checkout · Pay once · Delivered by email & WhatsApp",
			ar: "دفع آمن · دفعة واحدة · يصلك على البريد و WhatsApp",
		},
	},
	welcome: {
		title: { en: "Your Yango Play is ready", ar: "Yango Play جاهز" },
		sub: {
			en: "Paste the code on play.yango.com and your subscription starts right away",
			ar: "ألصق الكود على play.yango.com ويبدأ اشتراكك على الفور",
		},
		pass_label: { en: "Pass", ar: "باقة" },
		scan_to_activate: { en: "Scan to activate", ar: "امسح للتفعيل" },
		code_label: { en: "Your activation code", ar: "كود التفعيل" },
		copy: { en: "Copy", ar: "نسخ" },
		copied: { en: "Copied", ar: "تم النسخ" },
		qr_label: { en: "Scan with your phone", ar: "امسح بهاتفك" },
		steps_title: { en: "How to activate", ar: "كيف تفعّل الاشتراك" },
		step1_title: { en: "Open play.yango.com", ar: "افتح play.yango.com" },
		step1_body: {
			en: "Sign in to your Yango account or create a free one in 30 seconds",
			ar: "سجّل دخولك إلى حساب Yango أو أنشئ حسابًا مجانيًا خلال 30 ثانية",
		},
		step2_title: { en: "Open Activate Promo Code", ar: "افتح \"تفعيل كود الخصم\"" },
		step2_body: {
			en: "Find it in the side menu or your profile settings",
			ar: "ستجدها في القائمة الجانبية أو إعدادات حسابك",
		},
		step3_title: { en: "Paste your code and watch", ar: "ألصق الكود وابدأ المشاهدة" },
		step3_body: {
			en: "Your subscription activates instantly, no card, no auto-renewal",
			ar: "يبدأ اشتراكك فورًا، بدون بطاقة، بدون تجديد تلقائي",
		},
		cta_open: { en: "Activate Yango Play", ar: "فعّل Yango Play" },
		cta_support: {
			en: "Didn't receive your code? Contact support",
			ar: "لم يصلك الكود؟ تواصل مع الدعم",
		},
		also_sent: {
			en: "Also sent to your email and WhatsApp",
			ar: "أرسلنا الكود أيضًا إلى بريدك و WhatsApp",
		},
	},
	footer: {
		col_watch: { en: "Watch", ar: "شاهد" },
		col_also: { en: "Also with Yango Play", ar: "أيضًا مع Yango Play" },
		col_other: { en: "Other", ar: "غير ذلك" },
		watch_new: { en: "New Releases", ar: "الجديد" },
		watch_must: { en: "Must-Watch", ar: "يستحق المشاهدة" },
		watch_favorites: { en: "Forever Favorites", ar: "الأكثر شهرة" },
		watch_recent: { en: "Recently Added", ar: "أُضيف حديثًا" },
		watch_binge: { en: "Binge-Watch", ar: "ماراثون مشاهدة" },
		watch_only: { en: "Only on Yango Play", ar: "فقط على Yango Play" },
		watch_egypt: { en: "Made in Egypt", ar: "صُنع في مصر" },
		watch_best: { en: "Best Selections", ar: "أفضل الاختيارات" },
		also_yasmina: { en: "Yasmina AI Speaker", ar: "Yasmina AI Speaker" },
		also_music: { en: "Yango Music", ar: "Yango Music" },
		other_promo: { en: "Activate Promo Code", ar: "تفعيل كود الخصم" },
		other_support: { en: "Contact support", ar: "تواصل مع الدعم" },
		other_agreement: { en: "Agreement", ar: "الاتفاقية" },
		copyright: {
			en: "© 2023–2026 Funtech Loyalty Cards Services LLC, 18+",
			ar: "© 2023–2026 Funtech Loyalty Cards Services LLC, 18+",
		},
	},
	pills: {
		series: { en: "Series", ar: "مسلسل" },
		movie: { en: "Movie", ar: "فيلم" },
		live: { en: "Live", ar: "مباشر" },
		anime: { en: "Anime", ar: "أنمي" },
	},
	badges: {
		drama: { en: "Drama", ar: "دراما" },
		comedy: { en: "Comedy", ar: "كوميديا" },
		action: { en: "Action", ar: "أكشن" },
		mystery: { en: "Mystery", ar: "غموض" },
		sports: { en: "Sports", ar: "رياضة" },
		historical: { en: "Historical", ar: "تاريخي" },
		adventure: { en: "Adventure", ar: "مغامرات" },
		yango_original: { en: "Yango Original", ar: "Yango Original" },
		crunchyroll: { en: "Crunchyroll", ar: "Crunchyroll" },
		mbc_action: { en: "MBC Action", ar: "MBC Action" },
		egypt: { en: "Egypt", ar: "مصر" },
		uae: { en: "UAE", ar: "الإمارات" },
		ksa: { en: "KSA", ar: "السعودية" },
	},
} as const;

export type TranslationKey =
	| `${keyof typeof translations}.${string}`;

export function translate(
	key: string,
	lang: Lang,
): string {
	const [group, name] = key.split(".") as [
		keyof typeof translations,
		string,
	];
	const groupDict = translations[group] as Record<
		string,
		{ en: string; ar: string }
	>;
	const entry = groupDict?.[name];
	if (!entry) return key;
	return entry[lang];
}
