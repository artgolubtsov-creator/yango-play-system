import crypto from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { sendEmailCode, sendWhatsAppCode } from "@/lib/infobip";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getyangoplay.com";
const REDEEM_BASE = "https://plus.yango.com/en/gift";

/**
 * Shopify `orders/paid` webhook handler.
 *
 * Flow:
 *   1. Verify HMAC signature using SHOPIFY_WEBHOOK_SECRET.
 *   2. Parse the order, extract the activation code from a fulfillment
 *      property (Shopify gift-card workflow puts it on `line_items[].properties[]`
 *      with name "_yp_code" — adjust if your apps-side delivery differs).
 *   3. Dispatch WhatsApp + Email via Infobip in parallel.
 *
 * Failures on one channel never block the other — both run under
 * Promise.allSettled and each result is logged independently.
 */
export async function POST(req: NextRequest) {
	const rawBody = await req.text();
	const hmac = req.headers.get("x-shopify-hmac-sha256");
	if (!verifyShopifyHmac(rawBody, hmac)) {
		return NextResponse.json({ error: "unauthorized" }, { status: 401 });
	}

	let order: ShopifyOrder;
	try {
		order = JSON.parse(rawBody) as ShopifyOrder;
	} catch {
		return NextResponse.json({ error: "invalid_json" }, { status: 400 });
	}

	const code = extractActivationCode(order);
	if (!code) {
		console.warn("[order-paid] no activation code in order", order.id);
		return NextResponse.json({ ok: true, dispatched: 0 }, { status: 200 });
	}

	const email = order.contact_email ?? order.email ?? null;
	const phone =
		order.shipping_address?.phone ??
		order.billing_address?.phone ??
		order.customer?.phone ??
		null;
	const customerName =
		order.customer?.first_name?.trim() ||
		order.billing_address?.first_name?.trim() ||
		order.shipping_address?.first_name?.trim() ||
		"there";

	const planLabel = order.line_items?.[0]?.title ?? "Yango Play";

	const welcomeUrl = `${SITE_URL}/welcome?code=${encodeURIComponent(code)}`;

	const dispatches: Array<Promise<unknown>> = [];
	if (phone) {
		dispatches.push(
			sendWhatsAppCode({
				to: phone,
				customerName,
				code,
				planLabel,
			}).then(
				() => console.info("[order-paid] WhatsApp sent", order.id, phone),
				(err) =>
					console.error("[order-paid] WhatsApp failed", order.id, err.message),
			),
		);
	}
	if (email) {
		dispatches.push(
			sendEmailCode({
				to: email,
				customerName,
				code,
				planLabel,
				redeemUrl: REDEEM_BASE,
				welcomeUrl,
			}).then(
				() => console.info("[order-paid] Email sent", order.id, email),
				(err) =>
					console.error("[order-paid] Email failed", order.id, err.message),
			),
		);
	}

	await Promise.allSettled(dispatches);

	return NextResponse.json(
		{ ok: true, dispatched: dispatches.length },
		{ status: 200 },
	);
}

function verifyShopifyHmac(
	rawBody: string,
	providedBase64: string | null,
): boolean {
	if (!providedBase64) return false;
	const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
	if (!secret) return false;
	const computed = crypto
		.createHmac("sha256", secret)
		.update(rawBody, "utf8")
		.digest("base64");
	const a = Buffer.from(computed);
	const b = Buffer.from(providedBase64);
	if (a.length !== b.length) return false;
	return crypto.timingSafeEqual(a, b);
}

function extractActivationCode(order: ShopifyOrder): string | null {
	// Strategy 1: explicit line-item property keyed _yp_code (set by the
	// app that allocates a code at checkout time).
	for (const item of order.line_items ?? []) {
		for (const prop of item.properties ?? []) {
			if (prop.name === "_yp_code" || prop.name === "yp_code") {
				const v = String(prop.value ?? "").trim();
				if (v) return v;
			}
		}
	}
	// Strategy 2: order note attributes.
	for (const attr of order.note_attributes ?? []) {
		if (attr.name === "yp_code" || attr.name === "_yp_code") {
			const v = String(attr.value ?? "").trim();
			if (v) return v;
		}
	}
	return null;
}

// === Shopify webhook payload (minimal — only fields we read). ===

type ShopifyOrder = {
	id: number;
	email?: string | null;
	contact_email?: string | null;
	customer?: {
		first_name?: string;
		phone?: string | null;
	};
	shipping_address?: {
		first_name?: string;
		phone?: string | null;
	};
	billing_address?: {
		first_name?: string;
		phone?: string | null;
	};
	line_items?: Array<{
		title?: string;
		properties?: Array<{ name: string; value: unknown }>;
	}>;
	note_attributes?: Array<{ name: string; value: unknown }>;
};
