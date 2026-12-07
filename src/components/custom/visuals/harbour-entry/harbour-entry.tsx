import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import HarbourRules from "@/components/custom/visuals/harbour-entry/harbour-rules";
import {
	SCENARIO_IDS,
	SCENARIOS,
	type ScenarioId,
} from "@/components/custom/visuals/harbour-entry/harbour-scenarios";
import HarbourScene from "@/components/custom/visuals/harbour-entry/harbour-scene";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import PlayToggle from "@/components/custom/visuals/shared/play-toggle";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const DURATION_SECONDS = 5;

export interface IHarbourEntryProps {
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
	const [selected, setSelected] = useState<ScenarioId>(
		scenario ?? "larger-vessel",
	);
	const [playing, setPlaying] = useAutoplay(!hideAnswer);
	const [t, setT] = useState(0);
	const reduceMotion = useReducedMotion();
	const rootRef = useRef<HTMLDivElement>(null);
	const onScreen = useInView(rootRef);
	const current = SCENARIOS[selected];

	useAnimationFrame((_, delta) => {
		if (!playing || !onScreen) {
			return;
		}

		const next = t + delta / 1000 / DURATION_SECONDS;

		setT(Math.min(1, next));

		if (next >= 1) {
			setPlaying(false);
		}
	});

	function choose(id: ScenarioId) {
		setSelected(id);
		setT(0);
		setPlaying(!reduceMotion);
	}

	function toggle() {
		if (playing) {
			setPlaying(false);

			return;
		}

		if (t >= 1) {
			setT(0);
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
				label="Primjer"
				options={SCENARIO_IDS.map((id) => ({
					value: id,
					label: SCENARIOS[id].button,
				}))}
				value={selected}
				onChange={choose}
			/>

			<div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
				<div className="space-y-2">
					<HarbourScene scenario={current} t={t} />
					<div className="flex items-center gap-3">
						<PlayToggle
							playing={playing}
							onToggle={toggle}
							playLabel={t >= 1 ? "Ponovi" : "Pokreni"}
						/>
						<p className="text-[0.8rem] text-ink/70">
							Isprekidana crta je put. Narančasti krug: plovilo koje se uklanja.
						</p>
					</div>
				</div>

				<div className="space-y-3">
					<div
						className="rounded-2xl bg-tint p-3 text-[0.92rem] leading-relaxed"
						aria-live="polite"
					>
						<p className="font-serif text-lg">{current.title}</p>
						<p>{current.explanation}</p>
						<p className="mt-1 text-[0.85rem] text-ink/75">{current.rule}</p>
					</div>
					<HarbourRules />
				</div>
			</div>
		</div>
	);
}
