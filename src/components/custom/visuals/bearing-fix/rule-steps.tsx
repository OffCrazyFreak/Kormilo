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
	const first = formatClock(example.startMinutes);
	const second = formatClock(example.startMinutes + example.runMinutes);

	return (
		<div className="space-y-3" aria-live="polite">
			{minute < 0 && (
				<p className="text-[0.95rem] leading-snug">
					Svjetionik je još ispred pramca. Plovi istim kursom i brzinom dok
					pramčani kut ne bude 45°.
				</p>
			)}

			{minute >= 0 && (
				<p className="text-[0.95rem] leading-snug">
					U {first} svjetionik je pod pramčanim kutom 45°. Zapiši vrijeme.
				</p>
			)}

			{minute >= 0 && minute < example.runMinutes && (
				<p className="text-[0.95rem] leading-snug">
					Plovi dalje dok svjetionik ne bude točno po boku (90°).
				</p>
			)}

			{minute >= example.runMinutes && (
				<StatusBox className="space-y-3 text-[0.95rem] leading-snug">
					<p>
						U {second} je točno po boku (90°). Ploviš {example.knots} čvorova.
					</p>
					<p>
						Za {example.runMinutes} minuta, {example.hourWords}, prijeđeš{" "}
						{example.knots} x {example.hourFraction} = {example.distanceNm} NM.
						Toliko je svjetionik od tebe kad je po boku:{" "}
						<strong>{example.distanceNm} NM</strong>.
					</p>
				</StatusBox>
			)}

			<p className="text-[0.8rem] text-ink/70">
				Pramčani kut mjeriš od pramca, a ne od sjevera. Pravilo vrijedi kad kurs
				i brzina ostanu isti i nema struje. Crtice na kursu su nautičke milje.
			</p>
		</div>
	);
}
