import type { Decorator, Preview } from "@storybook/react-vite";
import "../src/index.css";

const themeDecorator: Decorator = (Story, context) => {
	const theme = context.globals.theme as "light" | "dark";
	const root = context.canvasElement?.ownerDocument?.documentElement;
	if (root) root.dataset.theme = theme;
	return Story(context);
};

/**
 * Globally toggles the document direction. Yango Play ships an Arabic
 * landing, so every component must be inspected in both orientations.
 * Applied to <html> so primitives that use `:dir(rtl)` selectors and
 * logical properties (margin-inline, text-align: start) flip naturally
 * without per-story scaffolding.
 */
const directionDecorator: Decorator = (Story, context) => {
	const dir = context.globals.direction as "ltr" | "rtl";
	const root = context.canvasElement?.ownerDocument?.documentElement;
	if (root) root.setAttribute("dir", dir);
	return Story(context);
};

const preview: Preview = {
	globalTypes: {
		theme: {
			description: "Color theme",
			toolbar: {
				title: "Theme",
				icon: "circlehollow",
				items: [
					{ value: "light", title: "Light", icon: "sun" },
					{ value: "dark", title: "Dark", icon: "moon" },
				],
				dynamicTitle: true,
			},
		},
		direction: {
			description: "Text direction (LTR / RTL for the Arabic landing)",
			toolbar: {
				title: "Direction",
				icon: "transfer",
				items: [
					{ value: "ltr", title: "LTR", right: "→" },
					{ value: "rtl", title: "RTL", right: "←" },
				],
				dynamicTitle: true,
			},
		},
	},
	initialGlobals: { theme: "light", direction: "ltr" },
	decorators: [themeDecorator, directionDecorator],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		backgrounds: { disable: true },
		a11y: { test: "todo" },
	},
};

export default preview;
