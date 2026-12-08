import { useState } from "react";
import DepthSlider from "@/components/custom/visuals/anchoring-scope/depth-slider";
import {
	boatShareOfRadius,
	DEFAULT_DEPTH,
	DEPTH_RANGE,
	WEATHERS,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";
import ScopeNote from "@/components/custom/visuals/anchoring-scope/scope-note";
import SideView from "@/components/custom/visuals/anchoring-scope/side-view";
import {
	STEP_IDS,
	STEPS,
	type StepId,
} from "@/components/custom/visuals/anchoring-scope/steps";
import SwingCircle from "@/components/custom/visuals/anchoring-scope/swing-circle";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readNumber,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IAnchoringScopeProps {
	depth?: number;
	weather?: Weather;
	/** Question media: the drawing with the depth, but no chain length, swing circle or steps. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IAnchoringScopeProps {
	return {
		depth: readNumber(props, "depth", DEPTH_RANGE),
		weather: readOption(props, "weather", WEATHERS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

const WEATHER_OPTIONS = [
	{ value: "calm", label: "Lijepo vrijeme" },
	{ value: "wind", label: "Puše vjetar" },
] as const;

export default function AnchoringScope({
	depth: initialDepth = DEFAULT_DEPTH,
	weather: initialWeather = "calm",
	hideAnswer = false,
}: IAnchoringScopeProps) {
	const [depth, setDepth] = useState(initialDepth);
	const [weather, setWeather] = useState<Weather>(initialWeather);
	const [step, setStep] = useState<StepId | undefined>();
	const boatShare = boatShareOfRadius(depth, weather);

	if (hideAnswer) {
		return (
			<div className="space-y-4">
				<SideView depth={depth} weather={weather} showLengths={false} />
				<SwingCircle
					boatShare={boatShare}
					showCircle={false}
					showBearings={false}
				/>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<DepthSlider value={depth} onChange={setDepth} />
			<OptionButtons
				label="Vrijeme"
				options={WEATHER_OPTIONS}
				value={weather}
				onChange={setWeather}
			/>

			<div className="grid gap-4 md:grid-cols-2">
				<div className="space-y-3">
					<p className="text-[0.85rem] font-medium">Sa strane</p>
					<SideView depth={depth} weather={weather} step={step} showLengths />
					<ScopeNote depth={depth} weather={weather} />
					<div className="space-y-2">
						<p className="text-[0.85rem] font-medium">Postupak sidrenja</p>
						<div className="flex items-start gap-2">
							<OptionButtons
								className="flex-1"
								label="Korak sidrenja"
								options={STEP_IDS.map((id) => ({
									value: id,
									label: STEPS[id].label,
								}))}
								value={step}
								onChange={setStep}
								onDeselect={() => setStep(undefined)}
							/>
							<ResetButton
								onReset={() => setStep(undefined)}
								disabled={step === undefined}
							/>
						</div>
						<StatusBox
							as="p"
							className="min-h-12 text-[0.9rem] leading-relaxed"
							aria-live="polite"
						>
							{step ? STEPS[step].text : "Dodirni korak da ga vidiš na crtežu."}
						</StatusBox>
					</div>
				</div>

				<div className="space-y-2">
					<p className="text-[0.85rem] font-medium">Odozgo: krug zaokreta</p>
					<SwingCircle
						boatShare={boatShare}
						showCircle
						showBearings={step === "provjeri"}
					/>
					<p className="text-[0.85rem] leading-relaxed text-ink/75">
						U krugu zaokreta ne smije biti drugih plovila ni plićina.
					</p>
				</div>
			</div>
		</div>
	);
}
