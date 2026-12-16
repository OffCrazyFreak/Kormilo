import { useTranslations } from "use-intl";
export default function IntroSection() {
	const t = useTranslations("landing");
	return (
		<section id="intro">
			<p>{t("hero.description")}</p>
			<h2>
				{t.rich("intro.title", { accent: (chunks) => <em>{chunks}</em> })}
			</h2>
			<p>{t("intro.description")}</p>
		</section>
	);
}
