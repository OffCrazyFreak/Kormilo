import { useFormatter, useTranslations } from "use-intl";
import {
	costs,
	feesCheckedOn,
	harbours,
} from "@/features/landing/constants/landing-content";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

export default function FreeSection() {
	const t = useTranslations("landing.pricing");
	const locale = useAppLocale();
	const format = useFormatter();

	function costLabel(cost: (typeof costs)[number]) {
		if (cost.id === "course")
			return t("approximateRange", { from: cost.from, to: cost.to });
		if (!cost.exact) return t("approximate", { amount: cost.amount });
		return t("exact", {
			amount: format.number(cost.amount, { minimumFractionDigits: 2 }),
		});
	}

	return (
		<section id="price">
			<div>
				<h2>{t("title")}</h2>
				<p>{t("description")}</p>
				<small>{t("noAds")}</small>
			</div>
			<div>
				{costs.map((cost) => (
					<div key={cost.id} className="fee">
						<b>{t(`costs.${cost.id}.label`)}</b>
						<span>{costLabel(cost)}</span>
					</div>
				))}
				<aside>
					{t("footnote", { date: formatWrittenDay(feesCheckedOn, locale) })}
				</aside>
				<p>{harbours.map(({ id }) => t(`harbours.${id}`)).join(" · ")}</p>
			</div>
		</section>
	);
}
