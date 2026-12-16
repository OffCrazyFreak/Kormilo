import { useAnimationFrame, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useFormatter, useMessages, useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import Stage from "../shared/offshore/stage";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";
import KnotDrawing from "./knot-drawing";
import type { KnotId } from "./knots";
import { paths } from "./paths";

interface ITyingViewProps {
	knot: KnotId;
}
const MOVE_MS = 3350;
const TIGHTEN_MS = 1850;
const REST_MS = 2000;
export default function TyingView({ knot }: ITyingViewProps) {
	const t = useTranslations("visuals.knot-steps");
	const format = useFormatter();
	const [playing, setPlaying] = useAutoplay();
	const [elapsed, setElapsed] = useState(0);
	const [speed, setSpeed] = useState(1);

	const host = useRef<HTMLDivElement>(null);
	const visible = useInView(host);
	const count = paths[knot].moves.length;
	const tying = count * MOVE_MS;
	const duration = tying + TIGHTEN_MS;
	useAnimationFrame((_, dt) => {
		if (!playing || !visible) return;
		setElapsed(
			(now) =>
				(now + Math.min(dt, 100) * (now < duration ? speed : 1)) %
				(duration + REST_MS),
		);
	});
	const value =
		elapsed < tying
			? elapsed / MOVE_MS
			: count + Math.min(1, (elapsed - tying) / TIGHTEN_MS);
	const fraction = Math.min(1, elapsed / duration);
	const instructions = useMessages().visuals["knot-steps"].tying[
		knot
	] as Record<string, string>;
	const caption =
		elapsed >= tying && elapsed < duration
			? t("tighten")
			: instructions[`part${Math.min(count, Math.floor(value))}`];
	return (
		<div ref={host} className="space-y-3">
			<Stage
				model={{ id: "knot-steps", knot }}
				frame={{ value }}
				label={t(`names.${knot}`)}
				caption={t(`names.${knot}`)}
			>
				<KnotDrawing knot={knot} value={value} label={t(`names.${knot}`)} />
			</Stage>

			<div className="flex items-center justify-between gap-2">
				<p className="font-serif text-xl">{t(`names.${knot}`)}</p>
				<PlayToggle playing={playing} onToggle={() => setPlaying(!playing)} />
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
				value={Math.round(fraction * 100)}
				min={0}
				max={100}
				display={format.number(fraction, { style: "percent" })}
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
			{(knot === "pasnjak" || knot === "muski") && (
				<p className="text-sm italic text-ink/75">{t(`mnemonics.${knot}`)}</p>
			)}
		</div>
	);
}
