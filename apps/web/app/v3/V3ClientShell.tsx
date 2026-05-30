"use client";

import type { ReactNode } from "react";
import { LangProvider, useLang } from "./_i18n/LangContext";

function DirShell({ children }: { children: ReactNode }) {
	const { dir } = useLang();
	return (
		<div data-v3 dir={dir}>
			{children}
		</div>
	);
}

export function V3ClientShell({ children }: { children: ReactNode }) {
	return (
		<LangProvider>
			<DirShell>{children}</DirShell>
		</LangProvider>
	);
}
