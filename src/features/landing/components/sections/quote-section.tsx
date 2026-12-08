import { useTranslations } from "use-intl";
import { LIGHT } from "@/features/landing/constants/palette";

export default function QuoteSection() {
	const t = useTranslations("landing.quote");

	return (
		<section className="relative px-5 py-16 md:px-12">
			<div className="mx-auto max-w-3xl text-center">
				<blockquote
					className="font-serif text-2xl italic leading-snug sm:text-3xl md:text-4xl"
					style={{ color: LIGHT }}
				>
					{t("text")}
				</blockquote>
				<p
					className="mt-4 font-mono text-[0.76rem] tracking-widest"
					style={{ color: "rgba(234,243,255,0.7)" }}
				>
					{t("source")}
				</p>
			</div>
		</section>
	);
}
