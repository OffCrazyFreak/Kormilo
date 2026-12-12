import { useTranslations } from "use-intl";

interface IHarbourRulesProps {
	/** The size step only applies when one of the two vessels is the larger one. */
	sizeApplies: boolean;
}

/** The rules that apply at a harbour mouth: the size rule first when a larger vessel is involved, so the outgoing boat does not always win, then the rule for entering and leaving. */
export default function HarbourRules({ sizeApplies }: IHarbourRulesProps) {
	const t = useTranslations("visuals.harbour-entry.rules");

	return (
		<div className="rounded-2xl border border-ink/12 p-3 text-[0.88rem] leading-relaxed">
			<p className="font-serif text-base">{t("title")}</p>
			<ol className="mt-1 list-decimal space-y-1 pl-5">
				{sizeApplies && <li>{t("size")}</li>}
				<li>{t("direction")}</li>
			</ol>
			<p className="mt-3 text-[0.8rem] text-ink/70">{t("source")}</p>
		</div>
	);
}
