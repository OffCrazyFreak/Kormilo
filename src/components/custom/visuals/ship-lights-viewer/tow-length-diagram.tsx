import { useTranslations } from "use-intl";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import type { TowLength } from "@/components/custom/visuals/ship-lights-viewer/tow-length";

interface ITowLengthDiagramProps {
	tow: TowLength;
}

const SCALE = 0.8;
const TUG_STERN = 62;
const HULL_Y = 24;
const LIMIT_X = TUG_STERN + 200 * SCALE;
const TOW_METRES: Record<TowLength, number> = { short: 120, long: 280 };

/** Top-down sketch: the tow is measured from the tug's stern to the stern of the last towed object. */
export default function TowLengthDiagram({ tow }: ITowLengthDiagramProps) {
	const t = useTranslations("visuals.ship-lights-viewer.towDiagram");
	const towStern = TUG_STERN + TOW_METRES[tow] * SCALE;
	const barge = { width: 52, height: 16 };
	const midY = HULL_Y + 9;

	return (
		<svg
			viewBox="0 0 320 96"
			className="block w-full"
			role="img"
			aria-label={t("label", { tow })}
		>
			<rect width="320" height="96" rx="12" fill={PALETTE.sea} />

			<line
				x1={LIMIT_X}
				x2={LIMIT_X}
				y1="12"
				y2="68"
				stroke={SIGNAL.red}
				strokeWidth="1.5"
				strokeDasharray="4 3"
			/>

			<line
				x1={TUG_STERN}
				x2={towStern - barge.width}
				y1={midY}
				y2={midY}
				stroke={PALETTE.navy}
				strokeWidth="1.5"
			/>
			<path
				d={`M10 ${midY} L22 ${HULL_Y} H${TUG_STERN} V${HULL_Y + 18} H22 z`}
				fill={PALETTE.navy}
			/>
			<rect
				x={towStern - barge.width}
				y={midY - barge.height / 2}
				width={barge.width}
				height={barge.height}
				rx="2"
				fill={PALETTE.ocean}
			/>

			<g stroke={PALETTE.navy} strokeWidth="1.5" fill="none">
				<line x1={TUG_STERN} x2={towStern} y1="56" y2="56" />
				<line x1={TUG_STERN} x2={TUG_STERN} y1="50" y2="62" />
				<line x1={towStern} x2={towStern} y1="50" y2="62" />
			</g>

			<g
				fontSize="11"
				fontWeight="700"
				stroke={PALETTE.sea}
				strokeWidth="3"
				paintOrder="stroke"
			>
				<text x="10" y="14" fill={PALETTE.navy}>
					{t("tug")}
				</text>
				<text x={LIMIT_X + 5} y="14" fill={SIGNAL.red}>
					200 m
				</text>
				<text
					x={(TUG_STERN + towStern) / 2}
					y="87"
					textAnchor="middle"
					fill={PALETTE.navy}
				>
					{t("span", { tow })}
				</text>
			</g>
		</svg>
	);
}
