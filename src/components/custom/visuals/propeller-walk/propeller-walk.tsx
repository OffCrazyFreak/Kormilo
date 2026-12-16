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

export default function PropellerWalk(props: IPropellerWalkProps) {
	const t = useTranslations("visuals.propeller-walk");
	const hideAnswer = props.hideAnswer ?? false;
	const [mode, setMode] = useState<Mode>(props.mode ?? "izboj");
	const [propeller, setPropeller] = useState<Propeller>(
		props.propeller ?? "desnokretni",
	);
	const [gear, setGear] = useState<Gear>(props.gear ?? "krmom");
	const [rudder, setRudder] = useState<Rudder>(props.rudder ?? "desno");
	const arrowId = useId();
	const flowArrowId = useId();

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
				variant: isRudder ? rudder : undefined,
			}}
			frame={{ value: turnsClockwise(propeller, gear) ? -1 : 1 }}
			label={label}
			animate
		>
			<svg
				viewBox={isRudder ? "-15 0 262 304" : "-15 0 370 304"}
				role="img"
				aria-label={label}
				className={`mx-auto block w-full ${isRudder ? "max-w-[18rem]" : "max-w-md"}`}
			>
				<defs>
					<RouteArrowMarker id={arrowId} color={PALETTE.navy} />
					<RouteArrowMarker id={flowArrowId} color={PALETTE.ocean} />
				</defs>
				<rect width="100%" height="304" rx="16" fill={PALETTE.sea} />
				<BoatScene
					gear={gear}
					rudder={isRudder ? rudder : undefined}
					swing={hideAnswer ? undefined : swing}
					arrowId={arrowId}
					flowArrowId={flowArrowId}
				/>
				{!isRudder && (
					<PropInset
						clockwise={turnsClockwise(propeller, gear)}
						arrowId={arrowId}
						showLabels={!hideAnswer}
					/>
				)}
			</svg>
		</Stage>
	);

	if (hideAnswer) {
		return drawing;
	}

	return (
		<div className="space-y-4">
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
