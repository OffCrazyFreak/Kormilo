import { useId, useState } from "react";
import { useTranslations } from "use-intl";
import BoatScene from "@/components/custom/visuals/propeller-walk/boat-scene";
import PropInset from "@/components/custom/visuals/propeller-walk/prop-inset";
import {
	GEARS,
	type Gear,
	MODES,
	type Mode,
	PROPELLERS,
	type Propeller,
	propellerSwing,
	RUDDERS,
	type Rudder,
	rudderSwing,
	turnsClockwise,
} from "@/components/custom/visuals/propeller-walk/propeller-walk-logic";
import WalkControls from "@/components/custom/visuals/propeller-walk/walk-controls";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";

interface IPropellerWalkProps {
	mode?: Mode;
	propeller?: Propeller;
	gear?: Gear;
	rudder?: Rudder;
	/** Question media: the boat, propeller and gear only, with no push arrows or text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IPropellerWalkProps {
	return {
		mode: readOption(props, "mode", MODES),
		propeller: readOption(props, "propeller", PROPELLERS),
		gear: readOption(props, "gear", GEARS),
		rudder: readOption(props, "rudder", RUDDERS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function PropellerWalk({
	mode: initialMode = "izboj",
	propeller: initialPropeller = "desnokretni",
	gear: initialGear = "krmom",
	rudder: initialRudder = "desno",
	hideAnswer = false,
}: IPropellerWalkProps) {
	const t = useTranslations("visuals.propeller-walk");

	const [mode, setMode] = useState<Mode>(initialMode);
	const [propeller, setPropeller] = useState<Propeller>(initialPropeller);
	const [gear, setGear] = useState<Gear>(initialGear);
	const [rudder, setRudder] = useState<Rudder>(initialRudder);
	const [playing, setPlaying] = useAutoplay();
	const arrowId = useId();
	const flowArrowId = useId();

	const clockwise = turnsClockwise(propeller, gear);
	const isRudder = mode === "kormilo";
	const swing = isRudder
		? rudderSwing(rudder, gear)
		: propellerSwing(propeller, gear);
	const label = isRudder
		? t("drawingLabel.rudder", { gear, rudder })
		: t("drawingLabel.propeller", { propeller, gear });

	const drawing = (
		<Stage
			model={{
				id: "propeller-walk",
				kind: propeller,
				weight: swing.angle,
				water: gear === "naprijed" ? 1 : -1,
				variant: isRudder ? rudder : undefined,
			}}
			frame={{ value: clockwise ? -1 : 1 }}
			label={t("inset.title")}
			disabled={hideAnswer}
			moving={playing}
		>
			<svg
				viewBox="-15 0 370 304"
				role="img"
				aria-label={label}
				className="mx-auto block w-full max-w-md"
			>
				<defs>
					<RouteArrowMarker id={arrowId} color={PALETTE.navy} />
					<RouteArrowMarker id={flowArrowId} color={PALETTE.ocean} />
				</defs>
				<rect x="-15" width="100%" height="304" rx="16" fill="#b3dfec" />
				{Array.from({ length: 15 }, (_, i) => (
					<path
						key={String(i * 21)}
						d={`M-12 ${i * 21} h360 M${i * 24} 0v304`}
						stroke="#0c5379"
						opacity=".12"
					/>
				))}
				<BoatScene
					gear={gear}
					rudder={isRudder ? rudder : undefined}
					swing={hideAnswer ? undefined : swing}
					arrowId={arrowId}
					flowArrowId={flowArrowId}
				/>

				<PropInset
					playing={playing && !hideAnswer}
					clockwise={clockwise}
					arrowId={arrowId}
					showLabels={!hideAnswer}
				/>
			</svg>
		</Stage>
	);

	if (hideAnswer) {
		return drawing;
	}

	return (
		<div className="space-y-4">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<div className="min-w-0 w-full">
					<WalkControls
						mode={mode}
						propeller={propeller}
						gear={gear}
						rudder={rudder}
						onMode={setMode}
						onPropeller={setPropeller}
						onGear={setGear}
						onRudder={setRudder}
					/>
				</div>
				<span className="text-sm">
					{t("inset.title")} ·{" "}
					{t(clockwise ? "inset.turnsRight" : "inset.turnsLeft")}
				</span>
				<PlayToggle
					tone="night"
					playing={playing}
					onToggle={() => setPlaying(!playing)}
				/>
			</div>
			{drawing}
			<StatusBox
				as="p"
				className="text-[0.9rem] leading-relaxed"
				aria-live="polite"
			>
				{t(`swing.${swing.note}`, { stern: swing.stern ?? "", rudder })}
			</StatusBox>
		</div>
	);
}
