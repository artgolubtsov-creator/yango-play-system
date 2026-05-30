import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Toast } from "./Toast";
import "./ToastViewport.css";
import { type ToastRecord, toastStore } from "./toastStore";

type Props = {
	/**
	 * Where the stack anchors. Defaults to top-center, matching the Figma
	 * spec ("должны появляться с анимацией наверху"). Bottom variants are
	 * supported for parity but not used in the current screens.
	 */
	position?: "top-center" | "top-right" | "bottom-center";
	/** Max simultaneous toasts. Older ones drop out FIFO. Default 3. */
	limit?: number;
};

const DEFAULT_DURATION = 4000;

/**
 * Top-anchored toast stack. Subscribes to `toastStore`, mounts each entry,
 * stages exit animation before unmounting so CSS transitions can play out.
 *
 * Animation budget is intentionally short (Emil's rule: enter ease-out,
 * exit also ease-out, both under 300ms). Entry slides down from the screen
 * edge with `@starting-style`; exit fades + lifts up + adds a 2px blur to
 * mask the cross-fade between adjacent stack items.
 */
export function ToastViewport({
	position = "top-center",
	limit = 3,
}: Props) {
	const records = useSyncExternalStore(
		toastStore.subscribe,
		toastStore.getSnapshot,
		toastStore.getSnapshot,
	);

	const [exiting, setExiting] = useState<Set<string>>(new Set());
	const timers = useRef<Map<string, number>>(new Map());

	useEffect(() => {
		for (const r of records) {
			if (timers.current.has(r.id)) continue;
			const ms = r.duration ?? DEFAULT_DURATION;
			if (!Number.isFinite(ms)) continue;
			const handle = window.setTimeout(() => beginDismiss(r.id), ms);
			timers.current.set(r.id, handle);
		}
		const liveIds = new Set(records.map((r) => r.id));
		for (const [id, handle] of timers.current) {
			if (!liveIds.has(id)) {
				clearTimeout(handle);
				timers.current.delete(id);
			}
		}
		return undefined;
	}, [records]);

	function beginDismiss(id: string) {
		setExiting((prev) => {
			if (prev.has(id)) return prev;
			const next = new Set(prev);
			next.add(id);
			return next;
		});
		window.setTimeout(() => {
			toastStore.dismiss(id);
			setExiting((prev) => {
				if (!prev.has(id)) return prev;
				const next = new Set(prev);
				next.delete(id);
				return next;
			});
		}, 240);
	}

	const visible: ToastRecord[] = records.slice(-limit);

	return (
		<div data-yp-toast-viewport data-position={position}>
			{visible.map((r) => (
				<div
					key={r.id}
					data-yp-toast-slot
					data-state={exiting.has(r.id) ? "leaving" : "entering"}
					onMouseEnter={() => {
						const handle = timers.current.get(r.id);
						if (handle != null) {
							clearTimeout(handle);
							timers.current.delete(r.id);
						}
					}}
					onMouseLeave={() => {
						if (exiting.has(r.id)) return;
						const ms = r.duration ?? DEFAULT_DURATION;
						if (!Number.isFinite(ms)) return;
						const handle = window.setTimeout(
							() => beginDismiss(r.id),
							1500,
						);
						timers.current.set(r.id, handle);
					}}
				>
					<Toast
						message={r.message}
						helper={r.helper ?? "none"}
						icon={r.icon}
						cover={r.cover}
						avatar={r.avatar}
						action={
							r.action
								? {
										icon: r.action.icon,
										label: r.action.label,
										onClick: () => {
											r.action?.onClick?.();
											beginDismiss(r.id);
										},
									}
								: undefined
						}
					/>
				</div>
			))}
		</div>
	);
}
