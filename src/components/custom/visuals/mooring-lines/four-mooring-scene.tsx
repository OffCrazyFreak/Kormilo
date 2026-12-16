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

interface IFourMooringSceneProps {
	end: "buoy" | "anchor";
	showNames: boolean;
}

const QUAY_EDGE = 50;
const BOW_Y = 178;

function MooringBuoy() {
	return (
		<circle
			cx="170"
			cy="244"
			r="10"
			fill={PALETTE.sun}
			stroke="white"
			strokeWidth="2"
		/>
	);
}

function MooringAnchor() {
	return (
		<g
			transform="translate(170 246)"
			fill="none"
			stroke={PALETTE.navy}
			strokeWidth="3.5"
			strokeLinecap="round"
		>
			<circle cy="-14" r="4" />
			<path d="M0 -10 V14 M-9 -4 H9 M-15 6 C-12 18 12 18 15 6" />
		</g>
	);
}

/** Boat stern to the quay with the bow held by a buoy or an anchor; the neighbours show why it saves space. */
export default function FourMooringScene({
	end,
	showNames,
}: IFourMooringSceneProps) {
	const endY = end === "buoy" ? 234 : 231;
	const t = useTranslations("visuals.mooring-lines.scene");

	return (
		<g>
			<rect y={QUAY_EDGE} width="340" height="260" fill={PALETTE.sea} />
			<SurveyWater top={QUAY_EDGE} width={340} height={260} />
			<Quay edge={QUAY_EDGE} />

			<Hull x={74} y={130} heading={180} faded />
			<Hull x={266} y={130} heading={180} faded />

			<Hull x={170} y={130} heading={180} />

			<Rope
				from={{ x: 162, y: 85 }}
				to={{ x: 138, y: QUAY_EDGE }}
				color={LINE_COLORS.stern}
			/>
			<Rope
				from={{ x: 178, y: 85 }}
				to={{ x: 202, y: QUAY_EDGE }}
				color={LINE_COLORS.stern}
			/>
			<Rope
				from={{ x: 170, y: BOW_Y }}
				to={{ x: 170, y: endY }}
				color={LINE_COLORS.mooring}
			/>

			<Bollard x={138} y={QUAY_EDGE} />
			<Bollard x={202} y={QUAY_EDGE} />
			{end === "buoy" ? <MooringBuoy /> : <MooringAnchor />}

			{showNames && (
				<>
					<SceneLabel x={18} y={22} anchor="start">
						{t("quay")}
					</SceneLabel>
					<SceneLabel x={170} y={34}>
						{t("sternTied")}
					</SceneLabel>
					<SceneLabel x={170} y={282}>
						{end === "buoy" ? t("bowOnBuoy") : t("bowOnAnchor")}
					</SceneLabel>
				</>
			)}
		</g>
	);
}
