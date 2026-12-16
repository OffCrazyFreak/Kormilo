import { useTranslations } from "use-intl";
import { readiness } from "@/features/landing/constants/landing-content";

export default function ReadinessSection() {
	const t = useTranslations("landing.readiness");

	return (
		<section id="ready">
			<div>
				<h2>{t("title")}</h2>
				<p>{t("description")}</p>
				<div className="badges">
					{readiness.badges.map((badge) => (
						<span key={badge}>{t(`badges.${badge}.name`)}</span>
					))}
				</div>
			</div>
		</section>
	);
}
