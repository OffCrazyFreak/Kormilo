import { useTranslations } from "use-intl";
import {
	type ChartPart,
	type Seabed,
	SOUNDINGS,
} from "@/components/custom/visuals/chart-reading/chart-parts";
import ChartPaper from "../shared/offshore/chart-paper";

interface IChartFigureProps {
	/** The part the learner picked; the other parts fade so it stands out. */
	active?: ChartPart;
	/** Letters of the seabed shown next to the soundings. */
	showSeabed: boolean;
	/** The seabed type whose letter the learner picked; the other soundings fade. */
	activeSeabed?: Seabed;
	/** Tapping a part of the drawing picks it, the same as its button. */
	onPickPart?: (part: ChartPart) => void;
	onPickSeabed?: (seabed: Seabed) => void;
}

const LAND = "#f5e7a3";
const SHALLOW = "#a5dce2";
const DEEP = "#fbfdff";
const INK = "#0b2a5b";

/** Rough width of a sounding label at 12 px, so the highlight ring fits around it. */
function labelWidth(depth: number, letter: string): number {
	return (String(depth).length + letter.length + 1) * 6.4;
}

function fade(part: ChartPart, active: ChartPart | undefined): number {
	return active === undefined || active === part ? 1 : 0.28;
}

/** A small invented chart: land, shallow water, deep water, a shoal under 2 m, soundings and a spot height. */
export default function ChartFigure({
	active,
	showSeabed,
	activeSeabed,
	onPickPart,
	onPickSeabed,
}: IChartFigureProps) {
	const t = useTranslations("visuals.chart-reading");

	// The buttons beside the drawing are the keyboard and screen reader path, so the drawing itself only takes taps.
	function tap(part: ChartPart) {
		return onPickPart
			? { onClick: () => onPickPart(part), className: "cursor-pointer" }
			: {};
	}

	return (
		<svg
			viewBox="0 0 320 190"
			role="img"
			aria-label={t("chartLabel")}
			className="block h-auto w-full rounded-[0.6rem] border border-ink/15 bg-white"
		>
			<g opacity={fade("deep", active)} {...tap("deep")}>
				<rect width="320" height="190" fill={DEEP} />
				<ChartPaper width={320} height={190} corner="none" />
			</g>

			<g opacity={fade("shallow", active)} {...tap("shallow")}>
				<path
					d="M0 0 H190 C182 45 150 75 160 115 C168 150 135 170 118 190 H0 Z"
					fill={SHALLOW}
				/>
				<path
					d="M190 0 C182 45 150 75 160 115 C168 150 135 170 118 190"
					fill="none"
					stroke={INK}
					strokeWidth="1.2"
					strokeDasharray="1.5 3.5"
					strokeLinecap="round"
				/>
			</g>

			<g opacity={fade("land", active)} {...tap("land")}>
				<path
					d="M0 0H130L129 9 121 13 124 25 113 31 109 26 101 36 106 45 97 55 90 53 89 65 96 68 94 82 106 97 101 104 107 113 95 118 88 127 89 139 80 145 77 161 66 165 69 175 61 182 60 190H0Z"
					fill={LAND}
					stroke={INK}
					strokeWidth="1.6"
				/>
			</g>

			<g opacity={fade("land", active)} pointerEvents="none">
				<path
					d="M66 103l15 -5 5 5 -12 7 -8 -7 M44 121l9 -3 3 6 -9 4Z M58 77l6 -6 6 6 -6 5Z"
					fill="#be9c69"
					stroke="#654c32"
					strokeWidth=".6"
				/>
				{[0, 9, 18, 27].map((i) => (
					<path
						key={i}
						transform={`translate(-${i} 0)`}
						d="M99 0Q82 22 83 36T76 56L78 75 82 88 74 104 68 115 56 119 48 147 40 148 28 168 24 190"
						fill="none"
						stroke="#a28d55"
						strokeWidth=".6"
						strokeDasharray="3 1"
					/>
				))}
				<path
					d="M79 0L65 14 72 26 65 41 41 49 29 69 30 95 16 109 17 141 0 154"
					stroke="#765937"
					fill="none"
					strokeWidth="1.4"
				/>
				<path
					d="M95 68l14 5 4-9M88 61l16-4M89 63l12-2M99 118l12 6"
					stroke="#343942"
					fill="none"
					strokeWidth="1.7"
				/>
				<path d="M112 64 Q123 63 126 78 Q111 75 112 64" fill="#bd167c" />
				<circle cx="112" cy="64" r="2" fill="white" stroke="#422b33" />
				{Array.from({ length: 28 }, (_, index) => index).map((i) => (
					<rect
						key={i}
						x={69 + (i % 5) * 4.2}
						y={76 + Math.floor(i / 5) * 4.5}
						width={i % 3 ? 2.45 : 3.4}
						height={i % 2 ? 2 : 3}
						fill="#735736"
						transform="rotate(-16 79 82)"
					/>
				))}
				<path
					d="M213 0Q200 33 187 53T174 105Q188 152 139 190M244 0Q225 29 205 41T194 87L190 131 166 171 164 190"
					fill="none"
					stroke="#588f94"
					strokeWidth=".75"
					strokeDasharray="2 2"
				/>
				<path d="M298 155l3 13 13 5-12 3-4 12-3-12-11-3 11-4Z" fill="#394750" />
			</g>
			<g opacity={fade("height", active)} {...tap("height")}>
				<rect x="38" y="50" width="38" height="26" fill="transparent" />
				<circle cx="46" cy="64" r="2.2" fill={INK} />
				<text
					paintOrder="stroke"
					stroke="#f5e7a3"
					strokeWidth="3"
					x="54"
					y="68"
					fontSize="12"
					fill={INK}
				>
					42
				</text>
			</g>

			<g opacity={fade("reef", active)} {...tap("reef")}>
				<circle cx="124" cy="146" r="18" fill="transparent" />
				<ellipse
					cx="124"
					cy="146"
					rx="15"
					ry="9"
					fill="#d3ecfa"
					stroke={INK}
					strokeWidth="1.2"
					strokeDasharray="1.5 3"
					strokeLinecap="round"
				/>
				<path
					d="M120 146 H128 M124 142 V150"
					stroke={INK}
					strokeWidth="1.4"
					strokeLinecap="round"
				/>
			</g>

			<g
				opacity={fade("sounding", active)}
				fill={INK}
				fontSize="12"
				{...(showSeabed ? {} : tap("sounding"))}
			>
				{SOUNDINGS.map((spot) => {
					const dimmed =
						showSeabed &&
						activeSeabed !== undefined &&
						activeSeabed !== spot.bottom;
					const picked = showSeabed && activeSeabed === spot.bottom;
					const letter = t(`seabed.${spot.bottom}.letter`);
					const width = labelWidth(spot.depth, letter);

					return (
						<g
							key={spot.bottom}
							opacity={dimmed ? 0.22 : 1}
							style={{ transition: "opacity 200ms ease" }}
							{...(showSeabed && onPickSeabed
								? {
										onClick: () => onPickSeabed(spot.bottom),
										className: "cursor-pointer",
									}
								: {})}
						>
							<rect
								x={spot.x - 5}
								y={spot.y - 16}
								width={width + 10}
								height="24"
								fill="transparent"
							/>
							{picked && (
								<circle
									cx={spot.x + width / 2}
									cy={spot.y - 4}
									r={width / 2 + 7}
									fill="#ffffff"
									stroke="#d9304f"
									strokeWidth="2"
								/>
							)}
							<text
								x={spot.x}
								y={spot.y}
								fontStyle="italic"
								fontWeight={picked ? 700 : 400}
							>
								{spot.depth}
								{showSeabed ? ` ${letter}` : ""}
							</text>
						</g>
					);
				})}
			</g>
		</svg>
	);
}
