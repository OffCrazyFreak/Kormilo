import { useTranslations } from "use-intl";
import { categories } from "@/features/landing/constants/landing-content";

export default function CategoriesSection() {
	const t = useTranslations("landing.categories");

	return (
		<section id="categories">
			<h2>{t.rich("title", { accent: (chunks) => <em>{chunks}</em> })}</h2>
			<div className="pair">
				{categories.map(({ code, messageKey, minAge }) => (
					<article key={code}>
						<small>{t("minAge", { age: minAge })}</small>
						<h3>{t(`${messageKey}.title`)}</h3>
						<b>{t(`${messageKey}.summary`)}</b>
						<p>{t(`${messageKey}.detail`)}</p>
					</article>
				))}
			</div>
		</section>
	);
}
