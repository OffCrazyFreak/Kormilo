import { useTranslations } from "use-intl";
import { LINE_COLORS } from "@/components/custom/visuals/mooring-lines/mooring-data";
import {
	Bollard,
	Hull,
	Quay,
	Rope,
	SceneLabel,
} from "@/components/custom/visuals/mooring-lines/scene-parts";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

interface ISideToSceneProps {
	showNames: boolean;
}

const QUAY_EDGE = 50;

/** Boat lying alongside the quay, bow to the right; the three lines are schematic, not exact leads. */
export default function SideToScene({ showNames }: ISideToSceneProps) {
	const t = useTranslations("visuals.mooring-lines.scene");

	return (
		<g>
			<rect y={QUAY_EDGE} width="340" height="150" fill={PALETTE.sea} />
			<SurveyWater top={QUAY_EDGE} width={340} height={260} />
			<Quay edge={QUAY_EDGE} />

			<Hull x={170} y={125} heading={90} />

			<Rope
				from={{ x: 146, y: 108 }}
				to={{ x: 108, y: QUAY_EDGE }}
				color={LINE_COLORS.stern}
			/>
			<Rope
				from={{ x: 172, y: 107 }}
				to={{ x: 218, y: QUAY_EDGE }}
				color={LINE_COLORS.spring}
			/>
			<Rope
				from={{ x: 200, y: 114 }}
				to={{ x: 262, y: QUAY_EDGE }}
				color={LINE_COLORS.bow}
			/>

			{[108, 218, 262].map((x) => (
				<Bollard key={x} x={x} y={QUAY_EDGE} />
			))}

			{showNames && (
				<>
					<SceneLabel x={108} y={34}>
						{t("sternLine")}
					</SceneLabel>
					<SceneLabel x={212} y={34}>
						{t("spring")}
					</SceneLabel>
					<SceneLabel x={272} y={34}>
						{t("bowLine")}
					</SceneLabel>
					<SceneLabel x={18} y={22} anchor="start">
						{t("quay")}
					</SceneLabel>
				</>
			)}
		</g>
	);
}
