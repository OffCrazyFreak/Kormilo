import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	WINDS,
	type WindId,
} from "@/components/custom/visuals/adriatic-winds/winds";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IWindCardProps {
	wind: WindId;
	showSigns: boolean;
}

export default function WindCard({ wind: id, showSigns }: IWindCardProps) {
	const t = useTranslations("visuals.adriatic-winds");
	const wind = WINDS[id];
	const [signsOpen, setSignsOpen] = useState(showSigns);

	return (
		<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
			<div>
				<p className="font-serif text-xl">
					{t(`names.${id}`)}{" "}
					<span className="font-mono text-[0.85rem] text-ocean">
						{wind.direction}
					</span>
				</p>
				<p className="text-ink/70">
					{wind.alsoCalled
						? t("card.blowsAlsoCalled", {
								from: t(`from.${id}`),
								alsoCalled: t(`alsoCalled.${wind.alsoCalled}`),
							})
						: t("card.blows", { from: t(`from.${id}`) })}
				</p>
			</div>
			<p>{t(`character.${id}`)}</p>
			{wind.signs && !signsOpen && (
				<button
					type="button"
					onClick={() => setSignsOpen(true)}
					className="text-[0.85rem] font-semibold text-ocean underline underline-offset-2 outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
				>
					{t("card.showSigns")}
				</button>
			)}
			{signsOpen && wind.signs && (
				<div>
					<p className="font-semibold">{t("card.signsTitle")}</p>
					<ul className="list-disc space-y-1 pl-5">
						{wind.signs.map((sign) => (
							<li key={sign}>{t(`signs.${sign}`)}</li>
						))}
					</ul>
				</div>
			)}
			{wind.advice && (
				<p className="rounded-xl bg-[#ffe89a]/60 p-2 font-medium dark:bg-amber-400/15 dark:text-amber-200">
					{t(`advice.${wind.advice}`)}
				</p>
			)}
		</StatusBox>
	);
}
