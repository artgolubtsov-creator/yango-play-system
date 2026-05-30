import QRCode from "qrcode";
import type { Metadata } from "next";
import { V3ClientShell } from "../v3/V3ClientShell";
import { V3Footer } from "../v3/_components/V3Footer";
import { V3Header } from "../v3/_components/V3Header";
import "../v3/v3.css";
import { V3Welcome } from "./V3Welcome";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your Yango Play is ready",
  description:
    "Activate your Yango Play subscription with the code we just sent you.",
  robots: { index: false, follow: false },
};

// Where the QR code scans to. play.yango.com gift redemption — we
// pre-fill the code as a query param so the scan turns into a one-tap
// activation rather than a manual copy-paste.
const REDEEM_BASE = "https://play.yango.com/en/gift";

async function buildQrSvg(code: string): Promise<string> {
  const url = `${REDEEM_BASE}?code=${encodeURIComponent(code)}`;
  return QRCode.toString(url, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: {
      // Solid black-on-white for max scanner reliability; the card
      // background around it carries the brand colour.
      dark: "#0a0812",
      light: "#ffffff",
    },
  });
}

type SearchParams = Promise<{ code?: string; plan?: string }>;

export default async function V3WelcomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  // Fallback to a sample code so the page renders cleanly when previewed
  // without a real order. Production traffic will always carry ?code=.
  const code = (params.code ?? "YP-DEMO-A1B2C3D4").toUpperCase();
  const plan = params.plan?.trim() || null;
  const qrSvg = await buildQrSvg(code);

  return (
    <V3ClientShell>
      <V3Header />
      {/* No negative marginTop here — Welcome content sits BELOW the sticky
          header, unlike Home where the Hero is designed to slide under it. */}
      <main>
        <V3Welcome
          code={code}
          qrSvg={qrSvg}
          redeemUrl={REDEEM_BASE}
          plan={plan}
        />
      </main>
      <V3Footer />
    </V3ClientShell>
  );
}
