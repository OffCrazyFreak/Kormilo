import { useTranslations } from "use-intl";
import type { SymbolPart } from "@/components/custom/visuals/chart-reading/chart-parts";

interface IChartSymbolsFigureProps {
	/** The symbol the learner picked; the others fade so it stands out. */
	active?: SymbolPart;
	/** Tapping a symbol in the drawing picks it, the same as its button. */
	onPick?: (part: SymbolPart) => void;
}

const LAND = "#f1d98c";
const WATER = "#fbfdff";
const INK = "#0b2a5b";
const MAGENTA = "#b5176f";

function fade(part: SymbolPart, active: SymbolPart | undefined): number {
	return active === undefined || active === part ? 1 : 0.22;
}

interface IAnchorProps {
	x: number;
	y: number;
	color: string;
	/** Turns the anchor upside down, as on the shore board. */
	inverted?: boolean;
	crossed?: boolean;
	size?: number;
}

/** A small anchor, 16 units tall at size 1, centred on x and y. */
function Anchor({
	x,
	y,
	color,
	inverted = false,
	crossed = false,
	size = 1,
}: IAnchorProps) {
	return (
		<g
			transform={`translate(${x} ${y}) scale(${size}) ${inverted ? "rotate(180)" : ""}`}
			fill="none"
			stroke={color}
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="0" cy="-8" r="2" />
			<path d="M0 -6 V8 M-4 -3 H4 M-8 3 Q-8 9 0 9 Q8 9 8 3" />
			{crossed && <path d="M-9 -9 L9 9 M9 -9 L-9 9" strokeWidth="1.4" />}
		</g>
	);
}

/** A small invented chart with the symbols of cables, pipelines and anchoring, as the lesson describes them. */
export default function ChartSymbolsFigure({
	active,
	onPick,
}: IChartSymbolsFigureProps) {
	const t = useTranslations("visuals.chart-reading");
	// The buttons beside the drawing are the keyboard and screen reader path, so the drawing itself only takes taps.
	function tap(part: SymbolPart) {
		return onPick
			? { onClick: () => onPick(part), className: "cursor-pointer" }
			: {};
	}

	return (
		<svg
			viewBox="0 0 320 190"
			role="img"
			aria-label={t("symbolsChartLabel")}
			className="block h-auto w-full rounded-[0.6rem] border border-ink/15 bg-white"
		>
			<rect width="320" height="190" fill={WATER} />
			<path
				d="M0 0 H112 C104 50 96 80 104 112 C110 140 92 165 78 190 H0 Z"
				fill={LAND}
				stroke={INK}
				strokeWidth="1.6"
			/>

			<g opacity={fade("cable", active)} {...tap("cable")}>
				<path
					d="M106 58 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0"
					fill="none"
					stroke="transparent"
					strokeWidth="18"
				/>
				<path
					d="M106 58 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0"
					fill="none"
					stroke={MAGENTA}
					strokeWidth="1.8"
				/>
			</g>

			<g opacity={fade("pipeline", active)} {...tap("pipeline")}>
				<path
					d="M104 112 H284"
					fill="none"
					stroke="transparent"
					strokeWidth="18"
				/>
				<path
					d="M104 112 H284"
					fill="none"
					stroke={MAGENTA}
					strokeWidth="1.8"
					strokeDasharray="6 4"
				/>
				<text x="186" y="106" fontSize="11" fill={MAGENTA} fontStyle="italic">
					{t("pipelineLabel")}
				</text>
			</g>

			<g opacity={fade("board", active)} {...tap("board")}>
				<rect
					x="72"
					y="76"
					width="26"
					height="26"
					rx="2"
					fill="#ffffff"
					stroke={INK}
					strokeWidth="1.4"
				/>
				<Anchor x={85} y={89} color={INK} inverted size={0.8} />
			</g>

			<g opacity={fade("anchorage", active)} {...tap("anchorage")}>
				<circle cx="166" cy="28" r="18" fill="transparent" />
				<Anchor x={166} y={28} color={INK} />
			</g>

			<g opacity={fade("dangerous", active)} {...tap("dangerous")}>
				<rect
					x="214"
					y="12"
					width="76"
					height="34"
					rx="3"
					fill="none"
					stroke={MAGENTA}
					strokeWidth="1.6"
					strokeDasharray="5 3"
				/>
				<Anchor x={240} y={29} color={MAGENTA} />
				<path
					d="M268 40 C258 34 262 26 266 20 C268 25 272 25 270 17 C278 24 280 34 268 40 Z"
					fill={MAGENTA}
				/>
			</g>

			<g opacity={fade("prohibited", active)} {...tap("prohibited")}>
				<rect
					x="170"
					y="136"
					width="120"
					height="42"
					rx="3"
					fill="none"
					stroke={MAGENTA}
					strokeWidth="1.6"
					strokeDasharray="5 3"
				/>
				<Anchor x={230} y={157} color={MAGENTA} crossed />
			</g>
		</svg>
	);
}
