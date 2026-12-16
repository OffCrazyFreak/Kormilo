import { SIZE } from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import ChartPaper from "../shared/offshore/chart-paper";

interface IChartBackdropProps {
	/** Id of the arrowhead marker the course line and the bow use. */
	arrowId: string;
}

const GRID = Array.from({ length: 4 }, (_, index) => (index + 1) * 68);

/** Sea with meridians and parallels, plus the shared arrowhead. */
export default function ChartBackdrop({ arrowId }: IChartBackdropProps) {
	return (
		<>
			<defs>
				<marker
					id={arrowId}
					viewBox="0 0 10 10"
					refX="5"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto"
				>
					<path d="M0 0 L10 5 L0 10 Z" fill={SIGNAL.red} />
				</marker>
			</defs>
			<ChartPaper width={SIZE} height={SIZE} />
			{GRID.map((position) => (
				<g key={position} stroke={PALETTE.navy} strokeOpacity="0.15">
					<line x1={position} y1="0" x2={position} y2={SIZE} />
					<line x1="0" y1={position} x2={SIZE} y2={position} />
				</g>
			))}
		</>
	);
}
