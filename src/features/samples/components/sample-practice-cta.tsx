import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";

interface ISamplePracticeCtaProps {
	/** How many questions the practice screen has for this page; omit for the whole course. */
	total?: number;
}

export default function SamplePracticeCta({ total }: ISamplePracticeCtaProps) {
	const t = useTranslations("samples.cta");

	return (
		<section className="mt-8 rounded-2xl border border-[#00aef3]/35 bg-tint p-5">
			<h2 className="font-serif text-[1.4rem] leading-snug">
				{total === undefined ? t("titleAll") : t("title", { total })}
			</h2>
			<p className="mt-2 text-[0.98rem] text-ink/80">{t("body")}</p>
			<Button asChild className="mt-4 min-h-11 rounded-full px-6">
				<Link to="/vjezba">{t("button")}</Link>
			</Button>
		</section>
	);
}
