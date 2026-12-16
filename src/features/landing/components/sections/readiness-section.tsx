import { useTranslations } from "use-intl";

export default function ReadinessSection() {
	const t = useTranslations("landing.readiness");

	return (
		<section id="ready">
			<div>
				<h2>{t("title")}</h2>
				<p>{t("description")}</p>
			</div>
		</section>
	);
}
