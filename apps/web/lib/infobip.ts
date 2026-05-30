/**
 * Infobip client — thin wrapper around the WhatsApp and Email APIs.
 *
 * Required env:
 *   INFOBIP_BASE_URL      e.g. https://abc123.api.infobip.com
 *   INFOBIP_API_KEY       account-scoped key (in `App {key}` Authorization)
 *   INFOBIP_WHATSAPP_FROM registered sender number, e.g. 447860099299
 *   INFOBIP_WHATSAPP_TEMPLATE template name pre-approved by Meta
 *   INFOBIP_EMAIL_FROM    verified sender, e.g. "Yango Play <hi@getyangoplay.com>"
 *
 * Each function throws on transport / 4xx / 5xx responses so the caller
 * can decide whether to retry, fall back, or surface the failure to
 * Sentry. WhatsApp + Email are independent — the webhook handler
 * dispatches both with Promise.allSettled and logs each result.
 */

type InfobipEnv = {
	baseUrl: string;
	apiKey: string;
};

function env(): InfobipEnv {
	const baseUrl = process.env.INFOBIP_BASE_URL;
	const apiKey = process.env.INFOBIP_API_KEY;
	if (!baseUrl || !apiKey) {
		throw new Error(
			"Infobip credentials missing: set INFOBIP_BASE_URL and INFOBIP_API_KEY",
		);
	}
	return { baseUrl: baseUrl.replace(/\/+$/, ""), apiKey };
}

async function infobipFetch<T>(path: string, body: unknown): Promise<T> {
	const { baseUrl, apiKey } = env();
	const res = await fetch(`${baseUrl}${path}`, {
		method: "POST",
		headers: {
			Authorization: `App ${apiKey}`,
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(body),
	});
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Infobip ${path} → ${res.status}: ${text.slice(0, 400)}`);
	}
	return (await res.json()) as T;
}

// === WhatsApp ===

type SendWhatsAppArgs = {
	to: string;
	customerName: string;
	code: string;
	planLabel: string;
	/** ISO language code matching the Meta template — "en" or "ar". */
	language?: "en" | "ar";
};

/**
 * Send a pre-approved WhatsApp template message with the activation
 * code. Template body must accept three placeholders in this order:
 *   {{1}} customer name
 *   {{2}} activation code
 *   {{3}} plan label (e.g. "Premium · 6 months")
 */
export async function sendWhatsAppCode(args: SendWhatsAppArgs): Promise<void> {
	const from = process.env.INFOBIP_WHATSAPP_FROM;
	const templateName = process.env.INFOBIP_WHATSAPP_TEMPLATE;
	if (!from || !templateName) {
		throw new Error(
			"Infobip WhatsApp env missing: INFOBIP_WHATSAPP_FROM / INFOBIP_WHATSAPP_TEMPLATE",
		);
	}

	await infobipFetch("/whatsapp/1/message/template", {
		messages: [
			{
				from,
				to: args.to.replace(/[^\d+]/g, ""),
				content: {
					templateName,
					templateData: {
						body: {
							placeholders: [args.customerName, args.code, args.planLabel],
						},
					},
					language: args.language ?? "en",
				},
			},
		],
	});
}

// === Email ===

type SendEmailArgs = {
	to: string;
	customerName: string;
	code: string;
	planLabel: string;
	redeemUrl: string;
	/** Welcome-page deep-link so the email links back to our QR + steps. */
	welcomeUrl: string;
};

/**
 * Send the activation email via Infobip's Email API. Both HTML and
 * plain-text versions ship — clients without HTML support still see
 * the code clearly.
 */
export async function sendEmailCode(args: SendEmailArgs): Promise<void> {
	const from = process.env.INFOBIP_EMAIL_FROM;
	if (!from) {
		throw new Error("Infobip Email env missing: INFOBIP_EMAIL_FROM");
	}

	const activateUrl = `${args.redeemUrl}?code=${encodeURIComponent(args.code)}`;
	const subject = `Your Yango Play is ready · ${args.code}`;

	const text = `Your Yango Play activation code: ${args.code}

Plan: ${args.planLabel}

Activate it at: ${activateUrl}

How to activate:
1. Open play.yango.com — sign in to your Yango account or create a free one in 30 seconds
2. Open Activate Promo Code — find it in the side menu or your profile settings
3. Paste your code and watch — your subscription activates instantly, no card, no auto-renewal

Need help? https://play.yango.com/support/en/contact-us/`;

	// Email-client-aware HTML. Tables-only layout, inline styles, dark-
	// mode meta, preheader snippet, Outlook MSO conditional. Mirrors the
	// /welcome page ticket aesthetic (top-strip with brand+plan, big
	// mono code, gradient CTA, numbered timeline) so the email reads as
	// the same product as the landing.
	const html = `<!doctype html>
<html lang="en" dir="ltr"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>Your Yango Play is ready</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>table,td,p,a,span,strong{font-family:Arial,sans-serif !important;}</style>
<![endif]-->
<style>
body{background:#07050d;}
@media only screen and (max-width:600px){
.yp-code{font-size:28px !important;letter-spacing:0.06em !important;}
.yp-card{padding:28px 18px !important;}
.yp-plan-chip{font-size:11px !important;padding:4px 9px !important;}
}
</style></head>
<body style="margin:0;padding:0;background:#07050d;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:#07050d">Your code: ${args.code}. Paste at play.yango.com to start watching, no card required.</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#07050d" style="background:#07050d"><tr><td align="center" style="padding:48px 16px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;width:100%">
<tr><td align="center" style="padding-bottom:28px"><span style="font-family:Impact,'Arial Black',sans-serif;font-size:28px;font-weight:900;color:#ffffff;letter-spacing:-0.02em">YANGO PLAY</span></td></tr>
<tr><td bgcolor="#13101d" class="yp-card" style="background:#13101d;border-radius:24px;padding:32px 28px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 22px"><tr>
<td align="left" style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#a8a3b3;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif"><span style="color:#d41bd8;font-size:13px;line-height:1">&#x2726;</span>&nbsp;&nbsp;Yango Play &nbsp;&middot;&nbsp; Pass</td>
<td align="right"><span class="yp-plan-chip" style="display:inline-block;padding:5px 11px;background:#3a1862;border:1px solid #5a2a8c;border-radius:999px;color:#ffffff;font-size:12px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;letter-spacing:0.01em">${args.planLabel}</span></td>
</tr></table>
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#8a8493;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">Your activation code</p>
<p class="yp-code" style="margin:0 0 28px;font-family:Menlo,Consolas,'Courier New',monospace;font-size:32px;font-weight:700;letter-spacing:0.08em;color:#ffffff;line-height:1.15">${args.code}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="left" style="margin:0"><tr>
<td bgcolor="#8119e9" style="border-radius:999px;background:#8119e9;background-image:linear-gradient(135deg,#8119e9 0%,#d41bd8 100%)">
<a href="${activateUrl}" target="_blank" style="display:inline-block;padding:14px 28px;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;line-height:20px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;border-radius:999px">Activate Yango Play</a>
</td></tr></table>
</td></tr>
<tr><td style="padding:36px 12px 0;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">
<p style="margin:0 0 18px;font-size:17px;font-weight:600;color:#ffffff;line-height:1.3">How to activate</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
<tr><td valign="top" width="44" style="padding-right:14px;padding-bottom:18px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#8119e9" align="center" valign="middle" width="32" height="32" style="background:#8119e9;background-image:linear-gradient(135deg,#8119e9 0%,#d41bd8 100%);border-radius:50%;color:#ffffff;font-size:14px;font-weight:700;line-height:32px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">1</td></tr></table></td>
<td valign="top" style="padding-bottom:18px"><p style="margin:0 0 4px;font-size:15px;font-weight:600;color:#ffffff;line-height:1.35">Open play.yango.com</p><p style="margin:0;font-size:14px;color:#a8a3b3;line-height:1.55">Sign in to your Yango account or create a free one in 30 seconds</p></td></tr>
<tr><td valign="top" width="44" style="padding-right:14px;padding-bottom:18px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#8119e9" align="center" valign="middle" width="32" height="32" style="background:#8119e9;background-image:linear-gradient(135deg,#8119e9 0%,#d41bd8 100%);border-radius:50%;color:#ffffff;font-size:14px;font-weight:700;line-height:32px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">2</td></tr></table></td>
<td valign="top" style="padding-bottom:18px"><p style="margin:0 0 4px;font-size:15px;font-weight:600;color:#ffffff;line-height:1.35">Open Activate Promo Code</p><p style="margin:0;font-size:14px;color:#a8a3b3;line-height:1.55">Find it in the side menu or your profile settings</p></td></tr>
<tr><td valign="top" width="44" style="padding-right:14px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#8119e9" align="center" valign="middle" width="32" height="32" style="background:#8119e9;background-image:linear-gradient(135deg,#8119e9 0%,#d41bd8 100%);border-radius:50%;color:#ffffff;font-size:14px;font-weight:700;line-height:32px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">3</td></tr></table></td>
<td valign="top"><p style="margin:0 0 4px;font-size:15px;font-weight:600;color:#ffffff;line-height:1.35">Paste your code and watch</p><p style="margin:0;font-size:14px;color:#a8a3b3;line-height:1.55">Your subscription activates instantly, no card, no auto-renewal</p></td></tr>
</table>
</td></tr>
<tr><td align="center" style="padding:40px 12px 0;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">
<p style="margin:0 0 8px;font-size:13px;color:#a8a3b3">Need help with your code?</p>
<p style="margin:0 0 28px"><a href="https://play.yango.com/support/en/contact-us/" target="_blank" style="color:#d41bd8;text-decoration:underline;font-size:13px">Contact support</a></p>
<p style="margin:0;font-size:11px;color:#6b6776;line-height:1.5">&copy; 2026 Yango Play. Activation codes are tied to the country of purchase.</p>
</td></tr>
</table>
</td></tr></table>
</body></html>`;

	const form = new FormData();
	form.append("from", from);
	form.append("to", args.to);
	form.append("subject", subject);
	form.append("text", text);
	form.append("html", html);

	const { baseUrl, apiKey } = env();
	const res = await fetch(`${baseUrl}/email/3/send`, {
		method: "POST",
		headers: {
			Authorization: `App ${apiKey}`,
			Accept: "application/json",
		},
		body: form,
	});
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Infobip email send → ${res.status}: ${text.slice(0, 400)}`);
	}
}
