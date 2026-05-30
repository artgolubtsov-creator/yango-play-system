import type { ReactNode } from "react";
import type { IconName } from "../Icon/Icon";
import type { ToastHelper } from "./Toast";

export type ToastAction = {
	icon?: IconName;
	label?: string;
	onClick?: () => void;
};

export type ToastInput = {
	message: ReactNode;
	helper?: ToastHelper;
	icon?: IconName;
	cover?: string;
	avatar?: string;
	action?: ToastAction;
	/** Auto-dismiss after N ms. Default 4000. Pass `Infinity` to keep open. */
	duration?: number;
};

export type ToastRecord = ToastInput & {
	id: string;
	createdAt: number;
};

type Listener = (toasts: ToastRecord[]) => void;

let toasts: ToastRecord[] = [];
const listeners = new Set<Listener>();
let counter = 0;

function notify() {
	for (const l of listeners) l(toasts);
}

export const toastStore = {
	subscribe(l: Listener): () => void {
		listeners.add(l);
		return () => {
			listeners.delete(l);
		};
	},
	getSnapshot(): ToastRecord[] {
		return toasts;
	},
	push(input: ToastInput): string {
		counter += 1;
		const id = `t${counter}_${Date.now().toString(36)}`;
		toasts = [...toasts, { ...input, id, createdAt: Date.now() }];
		notify();
		return id;
	},
	dismiss(id: string): void {
		toasts = toasts.filter((t) => t.id !== id);
		notify();
	},
	clear(): void {
		toasts = [];
		notify();
	},
};

/** Imperative entry point — `toast({ message: "Done!" })` from anywhere. */
export function toast(input: ToastInput): string {
	return toastStore.push(input);
}
