import { useTranslations } from "use-intl";
import {
	CENTER,
	EDGE_SOFTNESS,
	pointAt,
	SECTOR_FROM,
	SECTOR_TO,
	SIZE,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface ISectorOverlayProps {
	/** False for question media: only the beam line stays, since the zone itself is the answer. */
	showLabels: boolean;
}

const REACH = 260;
const ZONE_FILL = PALETTE.sun;
const CORE_OPACITY = 0.34;
const FADE_STEPS = 6;
const BOUNDARY = "#9a5a00";

function wedge(from: number, to: number, radius = REACH): string {
	const start = pointAt(from, radius);
	const end = pointAt(to, radius);
	const large = to - from > 180 ? 1 : 0;

	return `M${CENTER} ${CENTER} L${start.x} ${start.y} A${radius} ${radius} 0 ${large} 1 ${end.x} ${end.y} z`;
}

/** Steps of rising opacity across each boundary, so the edge reads as an estimate and not a sharp line. */
function fadeBands(edge: number, towardStern: 1 | -1) {
	const width = (2 * EDGE_SOFTNESS) / FADE_STEPS;

	return Array.from({ length: FADE_STEPS }, (_, index) => {
		const a = edge - towardStern * EDGE_SOFTNESS + towardStern * index * width;
		const b = a + towardStern * width;

		return {
			d: wedge(Math.min(a, b), Math.max(a, b)),
			opacity: (CORE_OPACITY * (index + 0.5)) / FADE_STEPS,
		};
	});
}

const textHalo = {
	stroke: "white",
	strokeWidth: 3,
	paintOrder: "stroke",
	strokeLinejoin: "round",
} as const;

export default function SectorOverlay({ showLabels }: ISectorOverlayProps) {
	const t = useTranslations("visuals.overtaking-zone.scene");
	const bands = [...fadeBands(SECTOR_FROM, 1), ...fadeBands(SECTOR_TO, -1)];
	// Port side, so the label stays clear of the starboard lane in the pass view.
	const arcStart = pointAt(SECTOR_TO, 64);
	const arcEnd = pointAt(270, 64);
	const angleLabel = pointAt(259, 72);
	const zoneLabel = pointAt(180, 60);

	return (
		<g>
			{showLabels && (
				<path
					d={wedge(SECTOR_FROM + EDGE_SOFTNESS, SECTOR_TO - EDGE_SOFTNESS)}
					fill={ZONE_FILL}
					opacity={CORE_OPACITY}
				/>
			)}
			{showLabels &&
				bands.map((band) => (
					<path
						key={band.d}
						d={band.d}
						fill={ZONE_FILL}
						opacity={band.opacity}
					/>
				))}

			<line
				x1="8"
				y1={CENTER}
				x2={SIZE - 8}
				y2={CENTER}
				stroke={PALETTE.navy}
				strokeOpacity="0.55"
				strokeWidth="1.5"
				strokeDasharray="6 5"
			/>

			{/* Inside the ring your boat moves on, so the boat never covers it. */}
			<text
				x="80"
				y={CENTER - 8}
				fontSize="12"
				fontWeight="700"
				fill={PALETTE.navy}
				{...textHalo}
			>
				{t("beam")}
			</text>

			{showLabels && (
				<g fontSize="12" fontWeight="700" fill={PALETTE.navy}>
					<path
						d={`M${arcStart.x} ${arcStart.y} A64 64 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
						fill="none"
						stroke={BOUNDARY}
						strokeWidth="1.5"
					/>
					<text
						x={angleLabel.x}
						y={angleLabel.y + 4}
						textAnchor="end"
						{...textHalo}
					>
						{t("angle")}
					</text>
					<text
						x={zoneLabel.x}
						y={zoneLabel.y}
						textAnchor="middle"
						fill={BOUNDARY}
						{...textHalo}
					>
						{t("zone")}
					</text>
				</g>
			)}
		</g>
	);
}
