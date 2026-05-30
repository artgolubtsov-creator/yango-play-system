/// <reference types="vitest/config" />
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite";

const dirname =
	typeof __dirname !== "undefined"
		? __dirname
		: path.dirname(fileURLToPath(import.meta.url));

const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;
const sentryRelease = process.env.GITHUB_SHA ?? "local-dev";

export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		sentryVitePlugin({
			org: "michael-browk",
			project: "yango-play-web",
			authToken: sentryAuthToken,
			release: { name: sentryRelease },
			sourcemaps: { assets: "./dist/**" },
			telemetry: false,
			disable: !sentryAuthToken,
		}),
	],
	build: {
		sourcemap: true,
	},
	define: {
		"import.meta.env.VITE_RELEASE": JSON.stringify(sentryRelease),
	},
	resolve: {
		alias: {
			"@": path.resolve(dirname, "./src"),
		},
	},
	test: {
		projects: [
			{
				extends: true,
				plugins: [
					storybookTest({
						configDir: path.join(dirname, ".storybook"),
					}),
				],
				test: {
					name: "storybook",
					browser: {
						enabled: true,
						headless: true,
						provider: playwright({}),
						instances: [{ browser: "chromium" }],
					},
				},
			},
		],
	},
});
