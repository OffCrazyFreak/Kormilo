import { useTranslations } from "use-intl";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IWindArrowProps {
	x: number;
	y: number;
}

/** Wind and waves come from the top of the drawing. */
export default function WindArrow({ x, y }: IWindArrowProps) {
	const t = useTranslations("visuals.man-overboard.scene");

	return (
		<g transform={`translate(${x} ${y})`} aria-hidden>
			<path
				d="M0 0 V34 M-6 26 L0 34 L6 26"
				fill="none"
				stroke={PALETTE.ocean}
				strokeWidth="2.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<text
				y="50"
				textAnchor="middle"
				fontSize="9"
				fontWeight="700"
				fill={PALETTE.ocean}
			>
				{t("windAndWaves")}
			</text>
		</g>
	);
}
