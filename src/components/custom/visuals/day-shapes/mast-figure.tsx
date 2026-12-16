import { useId } from "react";
import DayShapeIcon from "@/components/custom/visuals/day-shapes/day-shape-icon";
import type { Shape } from "@/components/custom/visuals/day-shapes/day-shape-states";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IMastFigureProps {
	shapes: readonly Shape[];
	label: string;
}

const MAST_X = 150;
const TOP = 36;
const GAP = 40;

/** A vessel by day with black shapes hung in a vertical line from the forestay. */
export default function MastFigure({ shapes, label }: IMastFigureProps) {
	const skyId = useId();

	return (
		<Stage model={{ id: "day-shapes", shapes }} label={label}>
			<svg
				viewBox="0 0 300 240"
				className="block w-full"
				role="img"
				aria-label={label}
			>
				<defs>
					<linearGradient id={skyId} x1="0" x2="0" y1="0" y2="1">
						<stop offset="0" stopColor="#62b9df" />
						<stop offset="1" stopColor="#ffe8b7" />
					</linearGradient>
				</defs>
				<rect width="300" height="240" rx="16" fill={`url(#${skyId})`} />
				<path
					d="M0 156L50 172L84 167L155 190L220 168L275 172L300 156V204H0Z"
					fill="#6e9995"
				/>
				<path d="M0 181L95 185L177 191L245 179L300 176V203H0Z" fill="#327c85" />
				<rect y="191" width="300" height="49" fill="#147792" />
				<path d="M46 206H249L226 218H90Z" fill="#1e4555" opacity=".65" />
				<path
					d="M12 215H69M34 224H109M97 213H184M195 218H280M184 227H230"
					stroke="#a9e3ed"
					opacity=".78"
				/>
				<path d="M40 182 H262 L246 206 H62 z" fill={PALETTE.navy} />
				<rect
					x="88"
					y="160"
					width="84"
					height="22"
					fill="#eaf3ff"
					stroke={PALETTE.navy}
					strokeWidth="1.5"
				/>
				<path d="M42 181Q162 186 261 181L257 188H48Z" fill="#fffae7" />
				<path d="M54 196L249 196" stroke="#db6144" strokeWidth="3" />
				<path
					d="M48 182V170H84V181M206 182V170L249 164V182"
					stroke="#798c8f"
					fill="none"
					strokeWidth="1.8"
				/>
				<path d="M94 161L102 144H124L127 161" fill="#f3f5ea" />
				<path d="M99 155L104 148H119V155M94 165H166V175H94Z" fill="#13465b" />
				<path
					d="M107 164V176M122 164V176M137 164V176M152 164V176"
					stroke="#faf5e8"
					strokeWidth="2"
				/>
				<path d="M90 160H173M96 143H126" stroke="#f7faf1" strokeWidth="3" />
				<circle
					cx="80"
					cy="177"
					r="7"
					stroke="#fb6e35"
					strokeWidth="3"
					fill="none"
				/>
				<path
					d="M150 24H198M172 24L190 47M190 23V13"
					stroke="#465b6b"
					strokeWidth="2"
				/>
				<line
					x1={MAST_X + 40}
					y1="182"
					x2={MAST_X + 40}
					y2="22"
					stroke="#3a4f6e"
					strokeWidth="4"
				/>
				<line
					x1={MAST_X + 40}
					y1="24"
					x2="252"
					y2="182"
					stroke="#3a4f6e"
					strokeWidth="1.2"
				/>
				<line
					x1={MAST_X}
					y1="24"
					x2={MAST_X + 40}
					y2="24"
					stroke="#3a4f6e"
					strokeWidth="2"
				/>
				<line
					x1={MAST_X}
					y1="24"
					x2={MAST_X}
					y2={TOP + GAP * Math.max(shapes.length, 1) - 12}
					stroke="#3a4f6e"
					strokeWidth="1"
				/>

				{shapes
					.map((shape, index) => ({ shape, y: TOP + 14 + index * GAP }))
					.map(({ shape, y }) => (
						<DayShapeIcon key={y} shape={shape} x={MAST_X} y={y} />
					))}
			</svg>
		</Stage>
	);
}
