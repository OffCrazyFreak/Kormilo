import { useTranslations } from "use-intl";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IShoreBearingsProps {
	from: { x: number; y: number };
}

const MARKS = [
	{ x: 60, number: 1 },
	{ x: 316, number: 2 },
];

/** Step 6: two fixed points on shore, checked from the boat now and then to see it is not dragging. */
export default function ShoreBearings({ from }: IShoreBearingsProps) {
	const t = useTranslations("visuals.anchoring-scope");
	return (
		<g>
			{MARKS.map((mark) => (
				<g key={mark.number}>
					<line
						x1={from.x}
						y1={from.y}
						x2={mark.x}
						y2={14}
						stroke={PALETTE.sun}
						strokeWidth="2"
						strokeDasharray="5 4"
					/>
					<rect
						x={mark.x - 4}
						y={4}
						width={8}
						height={12}
						fill={PALETTE.navy}
					/>
					<text
						x={mark.x}
						y={34}
						fontSize="12"
						fontWeight="700"
						fill={PALETTE.navy}
						stroke="white"
						strokeWidth="3"
						paintOrder="stroke"
						textAnchor="middle"
					>
						{t("shorePoint", { number: mark.number })}
					</text>
				</g>
			))}
		</g>
	);
}
