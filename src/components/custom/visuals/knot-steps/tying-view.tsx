import { useAnimationFrame, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useFormatter, useMessages, useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import Stage from "../shared/offshore/stage";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";
import KnotStepper from "./knot-stepper";
import type { KnotId } from "./knots";
import { paths } from "./paths";

interface ITyingViewProps {
	knot: KnotId;
}
const MOVE_MS = 3350;
const REST_MS = 2000;
export default function TyingView({ knot }: ITyingViewProps) {
	const t = useTranslations("visuals.knot-steps");
	const format = useFormatter();
	const [playing, setPlaying] = useAutoplay();
	const [elapsed, setElapsed] = useState(0);
	const [speed, setSpeed] = useState(1);
	const [flat, setFlat] = useState(false);
	const host = useRef<HTMLDivElement>(null);
	const visible = useInView(host);
	const count = paths[knot].moves.length;
	const duration = count * MOVE_MS;
	useAnimationFrame((_, dt) => {
		if (!playing || !visible || flat) return;
		setElapsed(
			(now) =>
				(now + Math.min(dt, 100) * (now < duration ? speed : 1)) %
				(duration + REST_MS),
		);
	});
	const value = Math.min(count, elapsed / MOVE_MS);
	const instructions = useMessages().visuals["knot-steps"].tying[
		knot
	] as Record<string, string>;
	const caption = instructions[`part${Math.floor(value)}`];
	return (
		<div ref={host} className="space-y-3">
			<Stage
				model={{ id: "knot-steps", knot }}
				frame={{ value }}
				label={t(`names.${knot}`)}
				onDiagram={setFlat}
			>
				<KnotStepper knot={knot} hideName={false} />
			</Stage>
			{!flat && (
				<>
					<div className="flex items-center justify-between gap-2">
						<p className="font-serif text-xl">{t(`names.${knot}`)}</p>
						<PlayToggle
							playing={playing}
							onToggle={() => setPlaying(!playing)}
						/>
					</div>
					<p
						aria-live="polite"
						aria-atomic="true"
						className="min-h-16 text-sm leading-relaxed"
					>
						{caption}
					</p>
					<LabelledSlider
						label={t("progress")}
						value={Math.round((value * 100) / count)}
						min={0}
						max={100}
						display={format.number(value / count, { style: "percent" })}
						onChange={(v) => {
							setPlaying(false);
							setElapsed((duration * v) / 100);
						}}
					/>
					<LabelledSlider
						label={t("speed")}
						value={speed}
						min={0.25}
						max={1.5}
						step={0.25}
						display={`${format.number(speed)}×`}
						onChange={setSpeed}
					/>
					<p className="text-sm text-ink/75">{t(`uses.${knot}`)}</p>
				</>
			)}
		</div>
	);
}
