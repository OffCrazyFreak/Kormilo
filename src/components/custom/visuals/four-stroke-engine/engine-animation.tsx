import { useAnimationFrame, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import {
	CYCLES,
	cycleDegrees,
	type EngineMode,
	middleOf,
	type StrokeId,
	strokeIndexAt,
} from "@/components/custom/visuals/four-stroke-engine/engine-cycles";
import EngineCylinder from "@/components/custom/visuals/four-stroke-engine/engine-cylinder";
import PlayRow from "@/components/custom/visuals/shared/play-row";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import { cn } from "@/lib/utils";

interface IEngineAnimationProps {
	mode: EngineMode;
	/** Freezes the picture on this stroke and hides its name until revealed, for questions. */
	frozenStroke?: StrokeId;
	/** Only the cylinder, for question media. */
	drawingOnly?: boolean;
}

const DEGREES_PER_SECOND = 120;

export default function EngineAnimation({
	mode,
	frozenStroke,
	drawingOnly = false,
}: IEngineAnimationProps) {
	const t = useTranslations("visuals.four-stroke-engine");
	const [playing, setPlaying] = useAutoplay(!frozenStroke);
	const [angle, setAngle] = useState(
		frozenStroke ? middleOf(mode, frozenStroke) : 30,
	);
	const [revealed, setRevealed] = useState(!frozenStroke);
	const strokes = CYCLES[mode];
	const index = strokeIndexAt(mode, angle);
	const stroke = strokes[index];

	const rootRef = useRef<HTMLDivElement>(null);
	const onScreen = useInView(rootRef);

	useAnimationFrame((_, delta) => {
		if (playing && onScreen) {
			setAngle(
				(previous) =>
					(previous + (delta / 1000) * DEGREES_PER_SECOND) % cycleDegrees(mode),
			);
		}
	});

	const cylinder = (
		<EngineCylinder
			mode={mode}
			angle={angle}
			label={
				revealed && stroke && !drawingOnly
					? t("strokeLabel", {
							name: t(`strokeNames.${stroke.name}`),
							text: t(`strokeTexts.${stroke.text}`),
						})
					: t("cylinderLabel")
			}
		/>
	);

	if (drawingOnly) {
		return (
			<div ref={rootRef} className="mx-auto max-w-xs">
				{cylinder}
			</div>
		);
	}

	return (
		<div ref={rootRef} className="grid gap-4 md:grid-cols-2 md:items-center">
			{cylinder}

			<div className="space-y-4">
				<ol className="grid list-none gap-2 p-0">
					{strokes.map((item, position) => (
						<li key={item.id}>
							<button
								type="button"
								onClick={() => {
									setPlaying(false);
									setAngle(position * 180 + 90);
									setRevealed(true);
								}}
								aria-pressed={revealed && position === index}
								className={cn(
									"min-h-11 w-full rounded-xl border px-3 py-2 text-left text-[0.88rem] font-medium focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
									revealed && position === index
										? "border-ink bg-brand text-white"
										: "border-ink/15 bg-paper",
								)}
							>
								{t(`strokeNames.${item.name}`)}
							</button>
						</li>
					))}
				</ol>

				<StatusBox
					className="min-h-16 text-[0.9rem] leading-relaxed"
					aria-live={playing ? "off" : "polite"}
				>
					{revealed && stroke ? (
						t(`strokeTexts.${stroke.text}`)
					) : (
						<button
							type="button"
							onClick={() => setRevealed(true)}
							className="font-semibold text-ocean underline underline-offset-2 focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
						>
							{t("reveal")}
						</button>
					)}
				</StatusBox>

				<PlayRow playing={playing} onToggle={() => setPlaying(!playing)}>
					<p className="text-[0.8rem] text-ink/70">
						{mode === "two-stroke" ? t("twoStrokeNote") : t("fourStrokeNote")}
					</p>
				</PlayRow>
			</div>
		</div>
	);
}
