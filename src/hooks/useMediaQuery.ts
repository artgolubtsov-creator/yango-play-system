import { useSyncExternalStore } from "react";

/**
 * SSR-safe `matchMedia` subscription. Returns `false` on the server pass
 * (the conservative branch — desktop variants render unchanged), then
 * hydrates to the real value once `window` is available.
 *
 * Usage: `const isCompact = useMediaQuery("(max-width: 767px)")`.
 */
export function useMediaQuery(query: string): boolean {
	return useSyncExternalStore(
		(notify) => {
			const mql = window.matchMedia(query);
			mql.addEventListener("change", notify);
			return () => mql.removeEventListener("change", notify);
		},
		() => window.matchMedia(query).matches,
		() => false,
	);
}
