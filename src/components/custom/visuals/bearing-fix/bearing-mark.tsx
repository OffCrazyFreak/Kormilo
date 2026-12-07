import {
	COURSE_Y,
	LIGHT,
} from "@/components/custom/visuals/bearing-fix/rule-layout";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface IBearingMarkProps {
	/** Boat position along the course line. */
	x: number;
	/** Relative bearing in degrees, measured from the bow (east) towards starboard. */
	angle: number;
	/** Clock time of a recorded reading. */
	time?: string;
	/** The reading at the boat right now, drawn stronger than a recorded one. */
	live?: boolean;
	/** Leaves out the degree label, when a recorded reading already shows nearly the same angle. */
	hideLabel?: boolean;
}

const ARC = 22;

function polar(x: number, radius: number, degrees: number) {
	const radians = (degrees * Math.PI) / 180;

	return {
		x: x + radius * Math.cos(radians),
		y: COURSE_Y + radius * Math.sin(radians),
	};
}

/** The bearing line from the boat to the lighthouse, with the angle between the bow and that line. */
export default function BearingMark({
	x,
	angle,
	time,
	live = false,
	hideLabel = false,
}: IBearingMarkProps) {
	const colour = live ? SIGNAL.red : PALETTE.ocean;
	const arcEnd = polar(x, ARC, angle);
	const label = polar(x, ARC + 14, angle / 2);

	return (
		<g>
			<line
				x1={x}
				y1={COURSE_Y}
				x2={LIGHT.x}
				y2={LIGHT.y}
				stroke={colour}
				strokeWidth={live ? 1.8 : 1.4}
				strokeDasharray={live ? undefined : "4 3"}
			/>
			<path
				d={`M${x + ARC} ${COURSE_Y} A${ARC} ${ARC} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
				fill="none"
				stroke={colour}
				strokeWidth="1.5"
			/>
			{!hideLabel && (
				<text
					x={label.x}
					y={label.y + 4}
					fontSize="11"
					fontWeight="700"
					textAnchor="middle"
					fill={colour}
				>
					{Math.round(angle)}°
				</text>
			)}

			{time && (
				<>
					<circle cx={x} cy={COURSE_Y} r="3.5" fill={colour} />
					<text
						x={x}
						y={COURSE_Y - 14}
						fontSize="11"
						fontWeight="600"
						textAnchor="middle"
						fill={PALETTE.navy}
					>
						{time}
					</text>
				</>
			)}
		</g>
	);
}
