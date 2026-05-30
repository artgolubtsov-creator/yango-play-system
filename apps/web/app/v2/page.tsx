import type { Metadata } from "next";
import { getProducts } from "@/lib/shopify/products";
import { buyVariant } from "../actions/buy";
import { V3ClientShell } from "../v3/V3ClientShell";
import { V3FAQ } from "../v3/_components/V3FAQ";
import { V3Footer } from "../v3/_components/V3Footer";
import { V3Header } from "../v3/_components/V3Header";
import { V3HowItWorks } from "../v3/_components/V3HowItWorks";
import { V3Reviews } from "../v3/_components/V3Reviews";
import { V3TopTitles } from "../v3/_components/V3TopTitles";
import { V2Hero } from "./_components/V2Hero";
import { V2StoreCatalog } from "./_components/V2StoreCatalog";
import "../v3/v3.css";

// Render at request time — Shopify tokens are runtime-only on the droplet.
export const dynamic = "force-dynamic";

// A/B test variant. noindex so it doesn't compete with `/` in search or
// surface as duplicate content while both landings run side by side.
export const metadata: Metadata = {
	title: "Store — Yango Play",
	robots: { index: false, follow: false },
};

/**
 * /v2 — store-framed landing variant. Marketing (Olesya) feedback
 * 2026-05-15: the main landing reads as "another Yango Play landing",
 * not a shop. This variant leads with the catalog: short hero, product
 * cards immediately, persuasion sections moved below. Same design
 * system, same Shopify checkout flow. `/` keeps the original for A/B.
 */
export default async function V2StorePage() {
	const products = await getProducts({ query: "tag:UAE", first: 30 });

	return (
		<V3ClientShell>
			<V3Header />
			<main style={{ marginTop: -68 }}>
				<V2Hero />
				<V2StoreCatalog products={products} onBuy={buyVariant} />
				<V3HowItWorks />
				<V3TopTitles />
				<V3Reviews />
				<V3FAQ />
			</main>
			<V3Footer />
		</V3ClientShell>
	);
}
