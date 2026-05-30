import {
	type RefObject,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";

type ScrollState = { canPrev: boolean; canNext: boolean };

/**
 * Behaviour hook for the Carousel shell. Owns:
 *   • can-scroll-prev / can-scroll-next derived state
 *   • prev/next that scroll one card-width
 *   • pointer drag-to-scroll (desktop only — touch already has native scroll)
 *   • keyboard ←/→ when the track is focused
 *
 * The track is expected to be a horizontally scrolling flex row; one card-
 * width is read from the first child via `firstChild.clientWidth + gap`.
 */
export function useCarousel(trackRef: RefObject<HTMLElement | null>) {
	const [state, setState] = useState<ScrollState>({
		canPrev: false,
		canNext: false,
	});

	const recompute = useCallback(() => {
		const el = trackRef.current;
		if (!el) return;
		// `scrollLeft` is positive in LTR, negative in RTL per CSSWG spec
		// ("scroll-position-relative-to-direction" — Chrome/Safari since 2023).
		const max = el.scrollWidth - el.clientWidth;
		const left = Math.abs(el.scrollLeft);
		const SLOP = 2; // sub-pixel rounding
		setState({ canPrev: left > SLOP, canNext: max - left > SLOP });
	}, [trackRef]);

	useEffect(() => {
		const el = trackRef.current;
		if (!el) return;
		recompute();
		el.addEventListener("scroll", recompute, { passive: true });
		const ro = new ResizeObserver(recompute);
		ro.observe(el);
		return () => {
			el.removeEventListener("scroll", recompute);
			ro.disconnect();
		};
	}, [recompute, trackRef]);

	const step = useCallback(
		(direction: 1 | -1) => {
			const el = trackRef.current;
			if (!el) return;
			const first = el.firstElementChild as HTMLElement | null;
			if (!first) return;
			const gap = parseFloat(getComputedStyle(el).columnGap || "0");
			const cardWidth = first.getBoundingClientRect().width + gap;
			const dir = getComputedStyle(el).direction;
			// In RTL, scrolling "next" moves toward negative scrollLeft.
			const sign = dir === "rtl" ? -1 : 1;
			el.scrollBy({ left: cardWidth * direction * sign, behavior: "smooth" });
		},
		[trackRef],
	);

	const prev = useCallback(() => step(-1), [step]);
	const next = useCallback(() => step(1), [step]);

	// === Drag-to-scroll (pointer events, desktop only) ===
	const dragRef = useRef<{
		startX: number;
		startScroll: number;
		pointerId: number;
	} | null>(null);

	useEffect(() => {
		const el = trackRef.current;
		if (!el) return;
		const onPointerDown = (e: PointerEvent) => {
			// Skip if the pointer is touch — native scroll is more natural there
			if (e.pointerType === "touch") return;
			// Don't hijack from interactive children (links, buttons)
			const target = e.target as HTMLElement;
			if (target.closest("a, button, input, [data-no-drag]")) return;
			dragRef.current = {
				startX: e.clientX,
				startScroll: el.scrollLeft,
				pointerId: e.pointerId,
			};
			el.setPointerCapture(e.pointerId);
			el.dataset.dragging = "";
		};
		const onPointerMove = (e: PointerEvent) => {
			const drag = dragRef.current;
			if (!drag || e.pointerId !== drag.pointerId) return;
			const delta = e.clientX - drag.startX;
			el.scrollLeft = drag.startScroll - delta;
		};
		const onPointerUp = (e: PointerEvent) => {
			const drag = dragRef.current;
			if (!drag || e.pointerId !== drag.pointerId) return;
			el.releasePointerCapture(e.pointerId);
			delete el.dataset.dragging;
			dragRef.current = null;
		};
		el.addEventListener("pointerdown", onPointerDown);
		el.addEventListener("pointermove", onPointerMove);
		el.addEventListener("pointerup", onPointerUp);
		el.addEventListener("pointercancel", onPointerUp);
		return () => {
			el.removeEventListener("pointerdown", onPointerDown);
			el.removeEventListener("pointermove", onPointerMove);
			el.removeEventListener("pointerup", onPointerUp);
			el.removeEventListener("pointercancel", onPointerUp);
		};
	}, [trackRef]);

	// === Keyboard navigation ===
	const onTrackKeyDown = useCallback(
		(e: React.KeyboardEvent<HTMLElement>) => {
			if (e.key === "ArrowRight") {
				e.preventDefault();
				next();
			} else if (e.key === "ArrowLeft") {
				e.preventDefault();
				prev();
			}
		},
		[prev, next],
	);

	return { ...state, prev, next, onTrackKeyDown };
}
