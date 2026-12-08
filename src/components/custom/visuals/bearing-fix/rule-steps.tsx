import { useTranslations } from "use-intl";
import {
	formatClock,
	type IRuleExample,
} from "@/components/custom/visuals/bearing-fix/rule-examples";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IRuleStepsProps {
	example: IRuleExample;
	minute: number;
}

/** What the learner should notice at the current point of the run, with the lesson's arithmetic at the end. */
export default function RuleSteps({ example, minute }: IRuleStepsProps) {
	const t = useTranslations("visuals.bearing-fix.rule");
	const first = formatClock(example.startMinutes);
	const second = formatClock(example.startMinutes + example.runMinutes);

	return (
		<div className="space-y-3" aria-live="polite">
			{minute < 0 && (
				<p className="text-[0.95rem] leading-snug">{t("ahead")}</p>
			)}

			{minute >= 0 && (
				<p className="text-[0.95rem] leading-snug">
					{t("at45", { time: first })}
				</p>
			)}

			{minute >= 0 && minute < example.runMinutes && (
				<p className="text-[0.95rem] leading-snug">{t("sailOn")}</p>
			)}

			{minute >= example.runMinutes && (
				<StatusBox className="space-y-3 text-[0.95rem] leading-snug">
					<p>{t("abeam", { time: second, knots: example.knots })}</p>
					<p>
						{t.rich("arithmetic", {
							minutes: example.runMinutes,
							example: example.id,
							knots: example.knots,
							fraction: example.hourFraction,
							distance: example.distanceNm,
							b: (chunks) => <strong>{chunks}</strong>,
						})}
					</p>
				</StatusBox>
			)}

			<p className="text-[0.8rem] text-ink/70">{t("footnote")}</p>
		</div>
	);
}
