import type { Rudder } from "@/components/custom/visuals/propeller-walk/propeller-walk-logic";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IRudderFlowProps {
	rudder: Rudder;
	arrowId: string;
}

const OFFSETS = [-7, 7];

/** Propeller wash running aft over the rudder blade and bent to the side the blade points. */
export default function RudderFlow({ rudder, arrowId }: IRudderFlowProps) {
	const bend = rudder === "desno" ? 1 : -1;

	return (
		<g>
			{OFFSETS.map((offset) => {
				const x = 115 + offset;

				return (
					<path
						key={offset}
						d={`M${x} 262 L${x} 272 Q${x} 290 ${x + bend * 22} 296`}
						fill="none"
						stroke={PALETTE.ocean}
						strokeWidth={2}
						markerEnd={`url(#${arrowId})`}
					/>
				);
			})}
		</g>
	);
}
