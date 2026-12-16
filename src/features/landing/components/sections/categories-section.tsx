import { useTranslations } from "use-intl";
import {
	categories,
	factsCheckedOn,
} from "@/features/landing/constants/landing-content";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

export default function CategoriesSection() {
	const t = useTranslations("landing.categories");
	const locale = useAppLocale();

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
			<aside>
				{t("footnote", { date: formatWrittenDay(factsCheckedOn, locale) })}
			</aside>
		</section>
	);
}
