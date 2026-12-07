import {
	CENTER,
	pointAt,
	SECTOR_FROM,
	SECTOR_TO,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

const RADIUS = 30;

function arc(from: number, to: number): string {
	const start = pointAt(from, RADIUS);
	const end = pointAt(to, RADIUS);
	const large = to - from > 180 ? 1 : 0;

	return `M${start.x} ${start.y} A${RADIUS} ${RADIUS} 0 ${large} 1 ${end.x} ${end.y}`;
}

/** Where the other vessel's sidelights and stern light shine: the stern light covers exactly the overtaking sector. */
export default function LightRing() {
	const sectors = [
		{ d: arc(0, SECTOR_FROM), color: SIGNAL.green },
		{ d: arc(SECTOR_FROM, SECTOR_TO), color: SIGNAL.white },
		{ d: arc(SECTOR_TO, 360), color: SIGNAL.red },
	];

	return (
		<g fill="none" aria-hidden>
			<circle
				cx={CENTER}
				cy={CENTER}
				r={RADIUS}
				stroke={PALETTE.navy}
				strokeOpacity="0.35"
				strokeWidth="7"
			/>
			{sectors.map((sector) => (
				<path
					key={sector.color}
					d={sector.d}
					stroke={sector.color}
					strokeWidth="4.5"
				/>
			))}
		</g>
	);
}
