interface IDimensionArrowProps {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	color: string;
	label?: string;
	active: boolean;
	/** Where the label sits relative to the arrow's midpoint. */
	labelDx?: number;
	labelDy?: number;
	labelAnchor?: "start" | "middle" | "end";
}

/** A double-headed dimension arrow that dims when another dimension is selected. */
export default function DimensionArrow({
	x1,
	y1,
	x2,
	y2,
	color,
	label,
	active,
	labelDx = 0,
	labelDy = 0,
	labelAnchor = "middle",
}: IDimensionArrowProps) {
	const dx = x2 - x1;
	const dy = y2 - y1;
	const length = Math.hypot(dx, dy);
	const ux = dx / length;
	const uy = dy / length;
	const head = 6;

	function headPath(x: number, y: number, direction: 1 | -1) {
		const bx = x - ux * head * direction;
		const by = y - uy * head * direction;

		return `M${bx - uy * 3.5} ${by + ux * 3.5} L${x} ${y} L${bx + uy * 3.5} ${by - ux * 3.5}`;
	}

	return (
		<g
			opacity={active ? 1 : 0.22}
			stroke={color}
			strokeWidth="2"
			fill="none"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="transition-opacity duration-200"
		>
			<line x1={x1} y1={y1} x2={x2} y2={y2} />
			<path d={headPath(x1, y1, -1)} />
			<path d={headPath(x2, y2, 1)} />
			{label && (
				<text
					x={(x1 + x2) / 2 + labelDx}
					y={(y1 + y2) / 2 + labelDy}
					fill={color}
					stroke="none"
					fontSize="11"
					fontWeight="700"
					textAnchor={labelAnchor}
				>
					{label}
				</text>
			)}
		</g>
	);
}
