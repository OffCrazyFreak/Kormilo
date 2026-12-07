import { useState } from "react";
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

export interface IOvertakingZoneProps {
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

const MODE_LABELS: Record<ModeId, string> = {
	position: "Položaj",
	pass: "Pretjecanje do kraja",
};

const KIND_LABELS: Record<OwnKind, string> = {
	power: "Ti si motorna brodica",
	sail: "Ti si jedrilica",
};

export default function OvertakingZone({
	position = "overtaking",
	own = "power",
	mode = "position",
	hideAnswer = false,
}: IOvertakingZoneProps) {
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
				label="Pogled odozgo: drugo plovilo u sredini i tvoja brodica oko njega."
			/>
		);
	}

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<OptionButtons
					label="Prikaz"
					options={MODES.map((id) => ({ value: id, label: MODE_LABELS[id] }))}
					value={selectedMode}
					onChange={setSelectedMode}
				/>
				<OptionButtons
					label="Vrsta tvoje brodice"
					options={OWN_KINDS.map((id) => ({
						value: id,
						label: KIND_LABELS[id],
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
