import { useTranslations } from "use-intl";
import useAreas from "@/lib/content/use-areas";

export default function AreasSection() {
	const t = useTranslations("landing.areas");
	const areas = useAreas();

	return (
		<section id="areas">
			<div>
				<h2>{t("title")}</h2>
				<p>{t("count", { count: areas.length })}</p>
			</div>
			<div>
				{areas.map((area) => (
					<details name="landing-areas" key={area.slug}>
						<summary>{area.title}</summary>
						<p>{area.summary}</p>
					</details>
				))}
			</div>
		</section>
	);
}
