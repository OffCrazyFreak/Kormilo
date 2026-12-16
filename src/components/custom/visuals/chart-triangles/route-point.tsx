import type { IPoint } from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IRoutePointProps {
	point: IPoint;
	/** Unit vector pointing away from the rose, so the name never sits on the ring. */
	side: IPoint;
	name: string;
}

export default function RoutePoint({ point, side, name }: IRoutePointProps) {
	return (
		<g>
			<circle cx={point.x} cy={point.y} r="4.5" fill={PALETTE.navy} />
			<text
				x={point.x + side.x * 15}
				y={point.y + side.y * 15 + 5}
				textAnchor="middle"
				fontSize="14"
				fontWeight="700"
				stroke="#fffdf0"
				strokeWidth="4"
				paintOrder="stroke"
				fill={PALETTE.navy}
			>
				{name}
			</text>
		</g>
	);
}
