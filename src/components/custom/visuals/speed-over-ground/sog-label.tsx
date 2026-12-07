import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface ISogLabelProps {
	x: number;
	/** Baseline of the second line; the first line sits one line above it. */
	y: number;
	anchor: "start" | "middle" | "end";
	color: string;
	title: string;
	value?: string;
}

/** A two-line arrow tag with a halo, so it stays readable where it meets a line. */
export default function SogLabel({
	x,
	y,
	anchor,
	color,
	title,
	value,
}: ISogLabelProps) {
	return (
		<text
			x={x}
			y={value ? y - 13 : y}
			textAnchor={anchor}
			fontSize="11.5"
			fontWeight="600"
			fill={color}
			stroke={PALETTE.foam}
			strokeWidth="3.5"
			strokeLinejoin="round"
			paintOrder="stroke"
		>
			{title}
			{value && (
				<tspan x={x} dy="14" fontSize="13" fontWeight="700">
					{value}
				</tspan>
			)}
		</text>
	);
}
