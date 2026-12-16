import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import HarbourRules from "@/components/custom/visuals/harbour-entry/harbour-rules";
import {
	SCENARIO_IDS,
	SCENARIOS,
	type ScenarioId,
} from "@/components/custom/visuals/harbour-entry/harbour-scenarios";
import HarbourScene from "@/components/custom/visuals/harbour-entry/harbour-scene";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import PlayRow from "@/components/custom/visuals/shared/play-row";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import EncounterTimeline from "../shared/sea/encounter-timeline";

const DURATION_SECONDS = 5;

interface IHarbourEntryProps {
	/** Which of the two cases is open first. */
	scenario?: ScenarioId;
	/** Question media: the harbour mouth and the boats only, with no names, rules or buttons. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IHarbourEntryProps {
	return {
		scenario: readOption(props, "scenario", SCENARIO_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function HarbourEntry({
	scenario,
	hideAnswer = false,
}: IHarbourEntryProps) {
	const t = useTranslations("visuals.harbour-entry");
	const [selected, setSelected] = useState<ScenarioId>(
		scenario ?? "larger-vessel",
	);
	const [playing, setPlaying] = useAutoplay(!hideAnswer);
	const [progress, setProgress] = useState(0);
	const reduceMotion = useReducedMotion();
	const rootRef = useRef<HTMLDivElement>(null);
	const onScreen = useInView(rootRef);
	const current = SCENARIOS[selected];

	useAnimationFrame((_, delta) => {
		if (!playing || !onScreen) {
			return;
		}

		const next = progress + delta / 1000 / DURATION_SECONDS;

		setProgress(Math.min(1, next));

		if (next >= 1) {
			setPlaying(false);
		}
	});

	function choose(id: ScenarioId) {
		setSelected(id);
		setProgress(0);
		setPlaying(!reduceMotion);
	}

	function toggle() {
		if (playing) {
			setPlaying(false);

			return;
		}

		if (progress >= 1) {
			setProgress(0);
		}

		setPlaying(true);
	}

	if (hideAnswer) {
		return (
			<HarbourScene scenario={current} t={current.questionFrame} hideAnswer />
		);
	}

	return (
		<div ref={rootRef} className="space-y-4">
			<OptionButtons
				tone="night"
				label={t("pickerLabel")}
				options={SCENARIO_IDS.map((id) => ({
					value: id,
					label: t(`scenarios.${id}.button`),
				}))}
				value={selected}
				onChange={choose}
			/>

			<div className="grid gap-4">
				<div className="space-y-2">
					<HarbourScene scenario={current} t={progress} />
					<PlayRow
						playing={playing}
						onToggle={toggle}
						playLabel={progress >= 1 ? t("replay") : t("play")}
					>
						<p className="text-[0.8rem] text-ink/70">{t("legend")}</p>
					</PlayRow>
					{!hideAnswer && (
						<EncounterTimeline
							progress={progress}
							onSeek={(v) => {
								setPlaying(false);
								setProgress(v);
							}}
						/>
					)}
				</div>

				<div className="space-y-3">
					<StatusBox
						className="text-[0.92rem] leading-relaxed"
						aria-live="polite"
					>
						<p className="font-serif text-lg">
							{t(`scenarios.${current.id}.title`)}
						</p>
						<p>{t(`scenarios.${current.id}.explanation`)}</p>
						<p className="mt-1 text-[0.85rem] text-ink/75">
							{t(`scenarios.${current.id}.rule`)}
						</p>
					</StatusBox>
					<HarbourRules
						sizeApplies={current.vessels.some((vessel) => vessel.large)}
					/>
				</div>
			</div>
		</div>
	);
}
