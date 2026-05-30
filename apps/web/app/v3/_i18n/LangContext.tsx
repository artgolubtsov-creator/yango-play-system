"use client";

import {
	type ReactNode,
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import { type Lang, translate } from "./translations";

type Ctx = {
	lang: Lang;
	setLang: (next: Lang) => void;
	t: (key: string) => string;
	dir: "ltr" | "rtl";
};

const LangCtx = createContext<Ctx | null>(null);

const STORAGE_KEY = "v3-lang";

export function LangProvider({ children }: { children: ReactNode }) {
	const [lang, setLangState] = useState<Lang>("en");

	useEffect(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
			if (saved === "en" || saved === "ar") setLangState(saved);
		} catch {
			// localStorage might be unavailable (incognito) — fine.
		}
	}, []);

	const setLang = useCallback((next: Lang) => {
		setLangState(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// ignore
		}
	}, []);

	const t = useCallback((key: string) => translate(key, lang), [lang]);

	const dir = lang === "ar" ? "rtl" : "ltr";

	return (
		<LangCtx.Provider value={{ lang, setLang, t, dir }}>
			{children}
		</LangCtx.Provider>
	);
}

export function useLang(): Ctx {
	const ctx = useContext(LangCtx);
	if (!ctx) {
		// Falling back to a default rather than throwing — keeps SSR safe
		// if a component renders outside the provider during hydration.
		return {
			lang: "en",
			setLang: () => {},
			t: (key: string) => translate(key, "en"),
			dir: "ltr",
		};
	}
	return ctx;
}
