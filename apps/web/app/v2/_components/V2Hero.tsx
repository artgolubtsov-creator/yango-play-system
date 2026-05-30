import { V3HeroPosterMosaic } from "../../v3/_components/V3HeroPosterMosaic";
import "./V2Hero.css";

/**
 * Store-variant hero. Short, left-aligned. The poster wall sits under a
 * heavy near-black veil so the covers read as faint texture. Headline
 * plus one line, no CTA.
 */
export function V2Hero() {
	return (
		<section
			className="v3-section relative overflow-hidden"
			style={{ paddingBlock: 0, minHeight: "40svh" }}
		>
			<V3HeroPosterMosaic />
			<span className="v2-hero-darken" aria-hidden />

			<div
				className="v3-shell relative z-10 flex flex-col items-start justify-end pb-4 md:pb-5"
				style={{ minHeight: "40svh", paddingTop: 96 }}
			>
				<div className="max-w-[760px]">
					<h1 className="text-display-xl" style={{ lineHeight: 1.02 }}>
						Get or gift a Yango Play voucher. Movies, series and
						anime
					</h1>
					<p className="v3-body font-medium mt-2 max-w-[54ch]">
						Get the code after payment, redeem it or hand it over as
						a gift
					</p>
				</div>
			</div>
		</section>
	);
}
