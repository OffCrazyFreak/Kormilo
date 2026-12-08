import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	OWN_KINDS,
	type OwnKind,
	orbitPose,
	POSITION_ANGLES,
	POSITIONS,
	type PositionId,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import OvertakingScene from "@/components/custom/visuals/overtaking-zone/overtaking-scene";
import PassMode from "@/components/custom/visuals/overtaking-zone/pass-mode";
import PositionMode from "@/components/custom/visuals/overtaking-zone/position-mode";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const MODES = ["position", "pass"] as const;

type ModeId = (typeof MODES)[number];

interface IOvertakingZoneProps {
	/** Where your boat starts around the other vessel. */
	position?: PositionId;
	/** Whether you are a power-driven boat or a sailing boat; the overtaking rule is the same. */
	own?: OwnKind;
	/** "pass" opens the full overtaking manoeuvre instead of the position slider. */
	mode?: ModeId;
	/** Question media: the drawing only, with no angle, zone name, controls or verdict. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IOvertakingZoneProps {
	return {
		position: readOption(props, "position", POSITIONS),
		own: readOption(props, "own", OWN_KINDS),
		mode: readOption(props, "mode", MODES),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function OvertakingZone({
	position = "overtaking",
	own = "power",
	mode = "position",
	hideAnswer = false,
}: IOvertakingZoneProps) {
	const t = useTranslations("visuals.overtaking-zone");
	const [selectedMode, setSelectedMode] = useState<ModeId>(mode);
	const [ownKind, setOwnKind] = useState<OwnKind>(own);
	const startAngle = POSITION_ANGLES[position];

	if (hideAnswer) {
		return (
			<OvertakingScene
				own={orbitPose(startAngle)}
				ownKind={own}
				showLane={false}
				showLabels={false}
				label={t("scene.hiddenLabel")}
			/>
		);
	}

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<OptionButtons
					label={t("modePickerLabel")}
					options={MODES.map((id) => ({
						value: id,
						label: t(`modes.${id}`),
					}))}
					value={selectedMode}
					onChange={setSelectedMode}
				/>
				<OptionButtons
					label={t("kindPickerLabel")}
					options={OWN_KINDS.map((id) => ({
						value: id,
						label: t(`kinds.${id}`),
					}))}
					value={ownKind}
					onChange={setOwnKind}
				/>
			</div>

			{selectedMode === "pass" ? (
				<PassMode ownKind={ownKind} />
			) : (
				<PositionMode startAngle={startAngle} ownKind={ownKind} />
			)}
		</div>
	);
}
