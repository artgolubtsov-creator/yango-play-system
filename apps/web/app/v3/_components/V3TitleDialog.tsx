"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/app/_components/yango/Badge";
import { Button } from "@/app/_components/yango/Button";
import { useLang } from "../_i18n/LangContext";
import "./V3TitleDialog.css";

export type V3DialogTitle = {
	slug: string;
	title: string;
	year: number | string;
	age: string;
	type: string;
	tags: string[];
	description: string;
	posterSrc: string;
};

type Props = {
	active: V3DialogTitle | null;
	onClose: () => void;
	onGetStarted: () => void;
};

export function V3TitleDialog({ active, onClose, onGetStarted }: Props) {
	const ref = useRef<HTMLDialogElement>(null);
	const { t } = useLang();

	useEffect(() => {
		const d = ref.current;
		if (!d) return;
		if (active && !d.open) d.showModal();
		else if (!active && d.open) d.close();
	}, [active]);

	return (
		<dialog
			ref={ref}
			className="v3-title-dialog"
			onClose={onClose}
			onClick={(e) => {
				if (e.target === ref.current) onClose();
			}}
		>
			{active && (
				<div className="v3-title-dialog-inner">
					<div className="v3-title-dialog-close">
						<Button
							type="secondary"
							size={40}
							onClick={onClose}
							aria-label={t("dialog.close")}
						>
							{t("dialog.close")}
						</Button>
					</div>

					<div
						className="v3-title-dialog-poster"
						role="img"
						aria-label={active.title}
						style={{ backgroundImage: `url(${active.posterSrc})` }}
					/>

					<div className="v3-title-dialog-body">
						<h3 className="v3-title-dialog-title text-display-xl">
							{active.title}
						</h3>

						<div className="v3-title-dialog-pills">
							<Badge tone="secondary">{active.year}</Badge>
							<Badge tone="secondary">{active.age}</Badge>
							<Badge tone="secondary">{active.type}</Badge>
							{active.tags.map((tag) => (
								<Badge key={tag} tone="secondary">
									{tag}
								</Badge>
							))}
						</div>

						<p className="v3-title-dialog-desc v3-body">
							{active.description}
						</p>

						<div className="v3-title-dialog-cta">
							<Button
								type="plus"
								size={52}
								onClick={onGetStarted}
								trailingIcon="chevron-right"
							>
								{t("dialog.get_started")}
							</Button>
						</div>
					</div>
				</div>
			)}
		</dialog>
	);
}
