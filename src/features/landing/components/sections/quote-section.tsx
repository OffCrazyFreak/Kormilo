import { useTranslations } from "use-intl";

export default function QuoteSection() {
	const t = useTranslations("landing.quote");

	return (
		<section id="quote">
			<h2>{t("text")}</h2>
			<small>{t("source")}</small>
		</section>
	);
}
