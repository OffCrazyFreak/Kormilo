import { useState } from "react";
import { useTranslations } from "use-intl";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import SignalQuiz from "@/components/custom/visuals/sound-signal-player/signal-quiz";
import SignalRow from "@/components/custom/visuals/sound-signal-player/signal-row";
import {
	PATTERN_IDS,
	PATTERNS,
	type PatternId,
	type SignalSet,
} from "@/components/custom/visuals/sound-signal-player/sound-patterns";
import { useSignalPlayer } from "@/components/custom/visuals/sound-signal-player/use-signal-player";
import { scheduleSignal } from "./sound-patterns";

const SETS = ["manoeuvre", "fog", "distress"] as const;
const MODES = ["list", "quiz"] as const;

interface ISoundSignalPlayerProps {
	/** One signal on its own; its meaning stays hidden until the learner reveals it. */
	pattern?: PatternId;
	set?: SignalSet;
	mode?: (typeof MODES)[number];
	/** Question media: no meaning and no blast lengths. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): ISoundSignalPlayerProps {
	return {
		pattern: readOption(props, "pattern", PATTERN_IDS),
		set: readOption(props, "set", SETS),
		mode: readOption(props, "mode", MODES),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function SoundSignalPlayer({
	pattern,
	set = "manoeuvre",
	mode = "list",
	hideAnswer = false,
}: ISoundSignalPlayerProps) {
	const t = useTranslations("visuals.sound-signal-player");
	const player = useSignalPlayer();
	const [revealed, setRevealed] = useState(false);
	const ids = PATTERN_IDS.filter((id) => PATTERNS[id].set === set);

	if (mode === "quiz" && !pattern) {
		return (
			<SignalQuiz
				ids={ids.filter((id) =>
					PATTERNS[id].elements.every(
						(element) => element === "short" || element === "long",
					),
				)}
			/>
		);
	}

	const playing = player.playingId
		? scheduleSignal(player.playingId).find(
				(s) =>
					s.start <= player.elapsed && s.start + s.duration > player.elapsed,
			)
		: undefined;
	const shown = pattern ? [pattern] : ids;

	return (
		<div className="space-y-4">
			<Stage
				model={{
					id: "sound-signal-player",
					kind: player.playingId
						? PATTERNS[player.playingId].elements[0]
						: undefined,
				}}
				frame={{ lit: !!playing, value: player.elapsed }}
			/>
			<div className="flex items-baseline justify-between gap-3">
				<p className="font-serif text-lg">
					{pattern ? t("singleTitle") : t(`sets.${set}`)}
				</p>
				{!hideAnswer && (
					<p className="font-mono text-[0.72rem] text-ink/60">{t("timing")}</p>
				)}
			</div>

			<div className="space-y-2">
				{shown.map((id) => (
					<SignalRow
						key={id}
						id={id}
						label={hideAnswer ? undefined : t(`patterns.${id}`)}
						playing={player.playingId === id}
						elapsed={player.elapsed}
						onPlay={() => player.play(id)}
						onStop={player.stop}
					>
						{hideAnswer ? null : pattern && !revealed ? (
							<button
								type="button"
								onClick={() => setRevealed(true)}
								className="text-[0.85rem] font-semibold text-ocean underline underline-offset-2 focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
							>
								{t("reveal")}
							</button>
						) : (
							<p className="text-[0.88rem] leading-snug">
								{t(`patterns.${id}`)}
							</p>
						)}
					</SignalRow>
				))}
			</div>

			<p className="text-[0.78rem] text-ink/60">{t("footnote")}</p>
		</div>
	);
}
