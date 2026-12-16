import { useAnimationFrame, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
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
import LabelledSlider from "../shared/labelled-slider";

interface IEngineAnimationProps {
	mode: EngineMode;
	/** Freezes the picture on this stroke and hides its name until revealed, for questions. */
	frozenStroke?: StrokeId;
	/** Only the cylinder, for question media. */
	drawingOnly?: boolean;
}

const DEGREES_PER_SECOND = 82;

function useCycle({ mode, frozenStroke, drawingOnly }: IEngineAnimationProps) {
	const [playing, setPlaying] = useAutoplay(!frozenStroke);
	const [angle, setAngle] = useState(
		frozenStroke ? middleOf(mode, frozenStroke) : 398 % cycleDegrees(mode),
	);
	const [revealed, setRevealed] = useState(!frozenStroke);
	const strokes = CYCLES[mode];
	const index = strokeIndexAt(mode, angle);
	const stroke = strokes[index];
	const shown = revealed && !drawingOnly;
	const active = revealed ? index : -1;

	const rootRef = useRef<HTMLDivElement>(null);
	const onScreen = useInView(rootRef);

	useAnimationFrame((_, delta) => {
		if (playing && onScreen && !drawingOnly) {
			setAngle(
				(previous) =>
					(previous + (Math.min(100, delta) / 1000) * DEGREES_PER_SECOND) %
					cycleDegrees(mode),
			);
		}
	});

	return {
		angle,
		setAngle,
		playing,
		setPlaying,
		rootRef,
		active,
		strokes,
		stroke,
		shown,
		setRevealed,
	};
}
export default function EngineAnimation({
	mode,
	frozenStroke,
	drawingOnly = false,
}: IEngineAnimationProps) {
	const t = useTranslations("visuals.four-stroke-engine");
	const format = useFormatter();
	const {
		angle,
		setAngle,
		playing,
		setPlaying,
		rootRef,
		active,
		strokes,
		stroke,
		shown,
		setRevealed,
	} = useCycle({ mode, frozenStroke, drawingOnly });
	const cylinder = (
		<EngineCylinder
			mode={mode}
			angle={angle}
			caption={
				shown
					? `${format.number(Math.floor(angle))}° / ${format.number(cycleDegrees(mode))}°`
					: undefined
			}
			label={
				shown && stroke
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
		<div ref={rootRef} className="space-y-4">
			{cylinder}

			<div className="space-y-4">
				<LabelledSlider
					label={t("crank")}
					min={0}
					max={cycleDegrees(mode)}
					value={Math.floor(angle)}
					display={`${format.number(Math.floor(angle))}°`}
					onChange={(v) => {
						setPlaying(false);
						setAngle(v);
						setRevealed(true);
					}}
				/>
				<ol className="flex flex-wrap gap-2 p-0">
					{strokes.map((item, position) => (
						<li key={item.id} className="grow">
							<button
								type="button"
								onClick={() => {
									setPlaying(false);
									setAngle(position * 180 + 90);
									setRevealed(true);
								}}
								aria-pressed={position === active}
								className={cn(
									"min-h-11 w-full rounded-xl border px-3 py-2 text-left text-[0.88rem] font-medium focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
									position === active
										? "border-transparent bg-[#ffb86f] text-[#092836]"
										: "border-white/20 bg-[#194052] text-white",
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
					{shown && stroke ? (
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

				<PlayRow
					playing={playing}
					onToggle={() => {
						setPlaying(!playing);
						setRevealed(true);
					}}
				>
					<p className="text-[0.8rem] text-ink/70">
						{mode === "two-stroke" ? t("twoStrokeNote") : t("fourStrokeNote")}
					</p>
				</PlayRow>
			</div>
		</div>
	);
}
