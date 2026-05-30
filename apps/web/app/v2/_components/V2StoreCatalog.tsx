"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { Button } from "@/app/_components/yango/Button";
import { trackButtonClick } from "@/lib/analytics/events";
import { parseSku } from "@/lib/analytics/sku";
import type { Product, ProductVariant } from "@/lib/shopify/types";
import { V3PeriodTabs } from "../../v3/_components/V3PeriodTabs";
import "./V2StoreCatalog.css";

type TierKey = "BASIC" | "PREMIUM" | "CRUNCHYROLL";
type DurationKey = "1M" | "6M" | "12M";

type Sku = {
	product: Product;
	variant: ProductVariant;
	duration: DurationKey;
};

type Shelf = {
	key: TierKey;
	name: string;
	/** Short label printed on the voucher (the card already says
	 * "Yango Plus" via the logo, so it drops the "Plus" prefix). */
	tierLabel: string;
	inside: string;
	benefits: string[];
	featured?: boolean;
	skus: Sku[];
};

// Store copy is hardcoded EN for this cut — AR i18n is a follow-up,
// same as V2Hero. The store voice is deliberately plain: what you get,
// no plan-funnel persuasion.
const SHELF_TEMPLATES: Array<Omit<Shelf, "skus">> = [
	{
		key: "BASIC",
		name: "Plus Basic",
		tierLabel: "Basic",
		inside: "Movies, series, music and Yango rides perks",
		benefits: [
			"Thousands of movies and series",
			"Yango Play music, ad-free",
			"Rides and delivery perks",
			"Watch on 2 screens",
		],
	},
	{
		key: "PREMIUM",
		name: "Plus Premium",
		tierLabel: "Premium",
		inside: "Everything in Basic, plus 4K and 4 screens",
		featured: true,
		benefits: [
			"Everything in Plus Basic",
			"4K Ultra HD where available",
			"Watch on 4 screens at once",
			"Extra rides and delivery perks",
		],
	},
	{
		key: "CRUNCHYROLL",
		name: "Plus x Crunchyroll",
		tierLabel: "Crunchyroll",
		inside: "Yango Play plus the full Crunchyroll anime library",
		benefits: [
			"Everything in Plus Premium",
			"Full Crunchyroll anime catalog",
			"New episodes after Japan air",
		],
	},
];

const DURATION_ORDER: DurationKey[] = ["1M", "6M", "12M"];
const DURATION_LABEL: Record<DurationKey, string> = {
	"1M": "1 month",
	"6M": "6 months",
	"12M": "12 months",
};
const DURATION_MONTHS: Record<DurationKey, number> = {
	"1M": 1,
	"6M": 6,
	"12M": 12,
};

function buildShelves(products: Product[]): Shelf[] {
	const shelves: Shelf[] = SHELF_TEMPLATES.map((t) => ({ ...t, skus: [] }));
	for (const p of products) {
		const variant = p.variants[0];
		if (!variant) continue;
		const sku = parseSku(variant.sku);
		if (!sku || sku.country !== "AE") continue;
		const shelf = shelves.find((s) => s.key === sku.tier);
		if (!shelf) continue;
		shelf.skus.push({ product: p, variant, duration: sku.duration });
	}
	for (const shelf of shelves) {
		shelf.skus.sort(
			(a, b) =>
				DURATION_ORDER.indexOf(a.duration) -
				DURATION_ORDER.indexOf(b.duration),
		);
	}
	return shelves.filter((s) => s.skus.length > 0);
}

function fmtPrice(v: ProductVariant): string {
	return Number.parseFloat(v.price.amount).toLocaleString("en", {
		maximumFractionDigits: 0,
	});
}

export function V2StoreCatalog({
	products,
	onBuy,
}: {
	products: Product[];
	onBuy: (variantId: string) => Promise<void>;
}) {
	const shelves = useMemo(() => buildShelves(products), [products]);
	const [open, setOpen] = useState<{ shelf: Shelf; sku: Sku } | null>(null);
	const [activeTier, setActiveTier] = useState<TierKey>("BASIC");
	const tierItems = useMemo(
		() => shelves.map((s) => ({ value: s.key, label: s.tierLabel })),
		[shelves],
	);

	// Track when the mobile switcher bar is pinned under the header so the
	// progressive blur + tint can fade in only while it's stuck.
	const barRef = useRef<HTMLDivElement>(null);
	const [stuck, setStuck] = useState(false);
	useEffect(() => {
		const el = barRef.current;
		if (!el) return;
		const onScroll = () => {
			setStuck(el.getBoundingClientRect().top <= 68.5);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	if (shelves.length === 0) return null;

	// Fall back to the first shelf if the BASIC default isn't in the set
	// for this country — keeps the switcher and content in sync.
	const activeShelf =
		shelves.find((s) => s.key === activeTier) ?? shelves[0];

	function selectTier(next: TierKey) {
		setActiveTier(next);
		trackButtonClick(`v2_tier_${next.toLowerCase()}`);
		// Jump back to the top of the catalog so the new tier reads from
		// its first voucher, not wherever the last tier was scrolled to.
		const section = document.getElementById("plans");
		if (section) {
			const top =
				window.scrollY + section.getBoundingClientRect().top - 68;
			window.scrollTo({ top, behavior: "smooth" });
		}
	}

	return (
		<section id="plans" className="v3-section v2-catalog">
			{/* Mobile only: sticky segmented control pinned under the header.
			    Desktop shows all three shelves at once, so no switcher. */}
			<div
				ref={barRef}
				className="v2-catalog-bar"
				data-stuck={stuck ? "true" : "false"}
			>
				{/* Progressive blur — fades in only while pinned. */}
				<div aria-hidden className="v2-catalog-blur">
					<span data-stage="1" />
					<span data-stage="2" />
					<span data-stage="3" />
					<span data-stage="4" />
				</div>
				<div aria-hidden className="v2-catalog-tint" />
				<div className="v3-shell relative">
					<V3PeriodTabs
						items={tierItems}
						value={activeShelf.key}
						onChange={selectTier}
						aria-label="Plan tier"
					/>
				</div>
			</div>

			<div className="v3-shell">
				{/* Mobile: just the switched-to tier. The tier summary
				    lives on each voucher card now, so no header line. */}
				<div className="v2-catalog-mobile">
					<div className="v2-vouchers">
						{activeShelf.skus.map((sku, i) => (
							<Voucher
								key={sku.variant.id}
								shelf={activeShelf}
								sku={sku}
								index={i}
								onOpen={() => setOpen({ shelf: activeShelf, sku })}
							/>
						))}
					</div>
				</div>

				{/* Desktop: all three shelves stacked. */}
				<div className="v2-catalog-desktop">
					{shelves.map((shelf) => (
						<div className="v2-shelf" key={shelf.key}>
							<div className="v2-shelf-head">
								<h3 className="text-display-m v2-shelf-title">
									{shelf.key === "CRUNCHYROLL" ? (
										<>
											Plus x{" "}
											<img
												src="/brand/crunchyroll-wordmark.svg"
												alt="Crunchyroll"
												className="v2-crunchyroll-logo"
											/>
										</>
									) : (
										shelf.name
									)}
								</h3>
							</div>
							<div className="v2-vouchers">
								{shelf.skus.map((sku, i) => (
									<Voucher
										key={sku.variant.id}
										shelf={shelf}
										sku={sku}
										index={i}
										onOpen={() => setOpen({ shelf, sku })}
									/>
								))}
							</div>
						</div>
					))}
				</div>

				<p className="v2-catalog-fine v3-small">
					Codes are tied to the country of purchase. No card saved, no
					auto-renewal
				</p>
			</div>

			{open && (
				<ProductDialog
					shelf={open.shelf}
					sku={open.sku}
					onBuy={onBuy}
					onClose={() => setOpen(null)}
				/>
			)}
		</section>
	);
}

function Voucher({
	shelf,
	sku,
	index,
	onOpen,
}: {
	shelf: Shelf;
	sku: Sku;
	index: number;
	onOpen: () => void;
}) {
	const { variant, duration } = sku;
	return (
		<button
			type="button"
			className="v2-voucher"
			data-tier={shelf.key}
			data-featured={shelf.featured ? "true" : undefined}
			style={{ animationDelay: `${index * 60}ms` }}
			onClick={onOpen}
			aria-label={`${shelf.name}, ${DURATION_LABEL[duration]} — view details`}
		>
			<div className="v2-voucher-top">
				<img
					src="/brand/yango-plus-logo.svg"
					alt="Yango Plus"
					className="v2-voucher-logo"
				/>
				<span className="v2-voucher-tier">{shelf.tierLabel}</span>
			</div>
			<div className="v2-voucher-mid">
				<span className="v2-voucher-duration text-display-m">
					{DURATION_LABEL[duration]}
				</span>
			</div>
			<p className="v2-voucher-desc">{shelf.inside}</p>
			<div className="v2-voucher-stub">
				<span className="v2-voucher-price">
					<span className="v2-voucher-price-cur">
						{variant.price.currencyCode}
					</span>
					<span className="v2-voucher-price-amt">{fmtPrice(variant)}</span>
				</span>
				<span className="v2-voucher-open">Buy</span>
			</div>
		</button>
	);
}

function ProductDialog({
	shelf,
	sku,
	onBuy,
	onClose,
}: {
	shelf: Shelf;
	sku: Sku;
	onBuy: (variantId: string) => Promise<void>;
	onClose: () => void;
}) {
	const { variant, duration } = sku;
	const [pending, startTransition] = useTransition();
	const months = DURATION_MONTHS[duration];
	const perMonth =
		months > 1
			? (Number.parseFloat(variant.price.amount) / months)
					.toFixed(1)
					.replace(".0", "")
			: null;

	function handleBuy() {
		trackButtonClick(
			`v2_buy_${shelf.key.toLowerCase()}_${duration.toLowerCase()}`,
		);
		startTransition(async () => {
			await onBuy(variant.id);
		});
	}

	return (
		<div
			className="v2-dialog-scrim"
			onClick={onClose}
			role="presentation"
		>
			<div
				className="v2-dialog"
				role="dialog"
				aria-modal="true"
				aria-label={`${shelf.name}, ${DURATION_LABEL[duration]}`}
				onClick={(e) => e.stopPropagation()}
			>
				<button
					type="button"
					className="v2-dialog-close"
					onClick={onClose}
					aria-label="Close"
				>
					{"✕"}
				</button>

				<span className="v2-dialog-tier">{shelf.name}</span>
				<h3 className="v2-dialog-duration">{DURATION_LABEL[duration]}</h3>

				<div className="v2-dialog-price">
					<span className="v2-dialog-price-amt">
						{variant.price.currencyCode} {fmtPrice(variant)}
					</span>
					{perMonth && (
						<span className="v2-dialog-price-pm v3-body-s">
							≈ {variant.price.currencyCode} {perMonth} / month
						</span>
					)}
				</div>

				<ul className="v2-dialog-benefits">
					{shelf.benefits.map((b) => (
						<li key={b} className="v3-body-s">
							{b}
						</li>
					))}
				</ul>

				<div className="v2-dialog-cta">
					<Button
						type="plus"
						size={52}
						loading={pending}
						onClick={handleBuy}
						style={{ width: "100%" }}
					>
						Buy this code
					</Button>
				</div>
				<p className="v2-dialog-gift v3-body-s">
					Buying for someone else? Forward the code email, or hand it
					over yourself. It works as a gift either way
				</p>
			</div>
		</div>
	);
}
