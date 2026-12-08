import {
	type ChartPart,
	type SeabedLetter,
	SOUNDINGS,
} from "@/components/custom/visuals/chart-reading/chart-parts";

interface IChartFigureProps {
	/** The part the learner picked; the other parts fade so it stands out. */
	active?: ChartPart;
	/** Letters of the seabed shown next to the soundings. */
	showSeabed: boolean;
	/** The seabed letter the learner picked; the other soundings fade. */
	activeLetter?: SeabedLetter;
	/** Tapping a part of the drawing picks it, the same as its button. */
	onPickPart?: (part: ChartPart) => void;
	onPickLetter?: (letter: SeabedLetter) => void;
}

const LAND = "#f1d98c";
const SHALLOW = "#a9d8f2";
const DEEP = "#fbfdff";
const INK = "#0b2a5b";

/** Rough width of a sounding label at 12 px, so the highlight ring fits around it. */
function labelWidth(spot: (typeof SOUNDINGS)[number]): number {
	return (String(spot.depth).length + spot.letter.length + 1) * 6.4;
}

function fade(part: ChartPart, active: ChartPart | undefined): number {
	return active === undefined || active === part ? 1 : 0.28;
}

/** A small invented chart: land, shallow water, deep water, a shoal under 2 m, soundings and a spot height. */
export default function ChartFigure({
	active,
	showSeabed,
	activeLetter,
	onPickPart,
	onPickLetter,
}: IChartFigureProps) {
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
			aria-label="Primjer pomorske karte s kopnom, plićinom, dubinama i visinom"
			className="block h-auto w-full rounded-[0.6rem] border border-ink/15 bg-white"
		>
			<g opacity={fade("deep", active)} {...tap("deep")}>
				<rect width="320" height="190" fill={DEEP} />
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
					d="M0 0 H130 C120 40 95 70 105 110 C112 140 80 165 60 190 H0 Z"
					fill={LAND}
					stroke={INK}
					strokeWidth="1.6"
				/>
			</g>

			<g opacity={fade("height", active)} {...tap("height")}>
				<rect x="38" y="50" width="38" height="26" fill="transparent" />
				<circle cx="46" cy="64" r="2.2" fill={INK} />
				<text x="54" y="68" fontSize="12" fill={INK}>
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
						activeLetter !== undefined &&
						activeLetter !== spot.letter;
					const picked = showSeabed && activeLetter === spot.letter;

					return (
						<g
							key={spot.letter}
							opacity={dimmed ? 0.22 : 1}
							style={{ transition: "opacity 200ms ease" }}
							{...(showSeabed && onPickLetter
								? {
										onClick: () => onPickLetter(spot.letter),
										className: "cursor-pointer",
									}
								: {})}
						>
							<rect
								x={spot.x - 5}
								y={spot.y - 16}
								width={labelWidth(spot) + 10}
								height="24"
								fill="transparent"
							/>
							{picked && (
								<circle
									cx={spot.x + labelWidth(spot) / 2}
									cy={spot.y - 4}
									r={labelWidth(spot) / 2 + 7}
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
								{showSeabed ? ` ${spot.letter}` : ""}
							</text>
						</g>
					);
				})}
			</g>
		</svg>
	);
}
