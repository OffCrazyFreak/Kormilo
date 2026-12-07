import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IStepArrowProps {
	from: number;
	to: number;
	label: string;
	y: number;
}

export default function StepArrow({ from, to, label, y }: IStepArrowProps) {
	const head = to > from ? -5 : 5;

	return (
		<g stroke={PALETTE.sun} strokeWidth="2.5" fill="none" strokeLinecap="round">
			<line x1={from} x2={to} y1={y} y2={y} />
			<path d={`M${to + head} ${y - 4} L${to} ${y} L${to + head} ${y + 4}`} />
			<text
				x={Math.min((from + to) / 2, Math.max(from, to) - 18)}
				y={y - 6}
				fontSize="12"
				fontWeight="700"
				fill={PALETTE.navy}
				stroke="none"
				textAnchor="middle"
			>
				{label}
			</text>
		</g>
	);
}
