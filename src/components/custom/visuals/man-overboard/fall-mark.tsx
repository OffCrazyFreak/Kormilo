import { useTranslations } from "use-intl";
import type { IPoint } from "@/components/custom/visuals/man-overboard/mob-steps";
import { SIGNAL } from "@/components/custom/visuals/shared/visual-palette";

interface IFallMarkProps {
	at: IPoint;
	showLabel: boolean;
}

/** The position saved on the GPS: the spot of the fall, which the person drifts away from. */
export default function FallMark({ at, showLabel }: IFallMarkProps) {
	const t = useTranslations("visuals.man-overboard.scene");

	return (
		<g transform={`translate(${at.x} ${at.y})`}>
			<path
				d="M-4 -4 L4 4 M4 -4 L-4 4"
				stroke={SIGNAL.red}
				strokeWidth="2"
				strokeLinecap="round"
			/>
			{showLabel && (
				<text
					y="-8"
					textAnchor="middle"
					fontSize="8"
					fontWeight="700"
					fill={SIGNAL.red}
				>
					{t("mobMark")}
				</text>
			)}
		</g>
	);
}
