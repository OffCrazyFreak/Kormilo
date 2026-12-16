import type { IVesselState } from "@/components/custom/visuals/collision-situations/collision-rules";
import DeckPlan from "@/components/custom/visuals/shared/sea/deck-plan";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IVesselMarkerProps {
	vessel: IVesselState;

	/** null hides the role tag, for question media. */
	role: "give-way" | "stand-on" | null;
	own: boolean;
}

/** Vessel seen from above with its course marker; a sail is drawn for sailing vessels. */
export default function VesselMarker({
	vessel,

	role,
	own,
}: IVesselMarkerProps) {
	const fill = own ? PALETTE.navy : PALETTE.ocean;

	return (
		<g>
			{role === "give-way" && (
				<circle
					cx={vessel.x}
					cy={vessel.y}
					r="22"
					fill="none"
					stroke={PALETTE.sun}
					strokeWidth="3"
					strokeDasharray="4 3"
				/>
			)}
			<DeckPlan
				x={vessel.x}
				y={vessel.y}
				heading={vessel.heading}
				sail={vessel.kind === "sail"}
				scale={1.25}
				fill={fill}
			/>
			<path
				transform={`translate(${vessel.x} ${vessel.y}) rotate(${vessel.heading})`}
				d="M-4 -24L0 -31L4 -24Z"
				fill={own ? "#54ffff" : "#fff7df"}
				stroke="#123543"
				strokeWidth="1"
			/>
		</g>
	);
}
