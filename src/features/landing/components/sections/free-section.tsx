import { useFormatter, useTranslations } from "use-intl";
import { costs, harbours } from "@/features/landing/constants/landing-content";

export default function FreeSection() {
	const t = useTranslations("landing.pricing");
	const format = useFormatter();

	function costLabel(cost: (typeof costs)[number]) {
		if (cost.id === "course")
			return t("approximateRange", { from: cost.from, to: cost.to });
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
				<p>{harbours.map(({ id }) => t(`harbours.${id}`)).join(" · ")}</p>
			</div>
		</section>
	);
}
