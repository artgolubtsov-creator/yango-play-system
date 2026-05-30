import * as Sentry from "@sentry/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const dsn = import.meta.env.VITE_SENTRY_DSN;
if (dsn) {
	Sentry.init({
		dsn,
		environment: import.meta.env.VITE_ENV ?? import.meta.env.MODE,
		release: import.meta.env.VITE_RELEASE,
		tracesSampleRate: 0.01,
		replaysSessionSampleRate: 0,
		replaysOnErrorSampleRate: 0,
		integrations: [Sentry.browserTracingIntegration()],
		beforeSend(event) {
			const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
			if (/FBAN|FBAV|Instagram|TikTok|Twitter|Threads/i.test(ua)) {
				const frames = event.exception?.values?.[0]?.stacktrace?.frames;
				const own = frames?.some(
					(f) =>
						f.filename?.includes("getyangoplay") ||
						f.filename?.includes(location.origin),
				);
				if (!own) return null;
			}
			return event;
		},
	});
}

const root = document.getElementById("root");
if (!root) throw new Error("#root not found");

createRoot(root).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
