interface IDimensionArrowProps {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
}
export default function DimensionArrow({
	x1,
	y1,
	x2,
	y2,
}: IDimensionArrowProps) {
	const dx = x2 - x1,
		dy = y2 - y1;
	const length = Math.hypot(dx, dy),
		angle = (Math.atan2(dy, dx) * 180) / Math.PI;
	return (
		<g transform={`translate(${x1} ${y1}) rotate(${angle})`} fill="#ffb448">
			<path
				d={`M0 0L9 -5V-1.6H${length - 9}V-5L${length} 0L${length - 9} 5V1.6H9V5Z`}
			/>
		</g>
	);
}
