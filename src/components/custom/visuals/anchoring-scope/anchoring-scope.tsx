import { useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import {
	boatShareOfRadius,
	chainLength,
	DEFAULT_DEPTH,
	DEPTH_RANGE,
	formatMetres,
	MAX_SCOPE,
	seabedToBow,
	WEATHERS,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";
import ScopeNote from "@/components/custom/visuals/anchoring-scope/scope-note";
import SideView from "@/components/custom/visuals/anchoring-scope/side-view";
import {
	STEP_IDS,
	type StepId,
} from "@/components/custom/visuals/anchoring-scope/steps";
import SwingCircle from "@/components/custom/visuals/anchoring-scope/swing-circle";
import LabelledSlider from "@/components/custom/visuals/shared/labelled-slider";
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
	{ value: "calm", labelKey: "weather.calm" },
	{ value: "wind", labelKey: "weather.wind" },
] as const;

export default function AnchoringScope({
	depth: initialDepth = DEFAULT_DEPTH,
	weather: initialWeather = "calm",
	hideAnswer = false,
}: IAnchoringScopeProps) {
	const t = useTranslations("visuals.anchoring-scope");
	const [depth, setDepth] = useState(initialDepth);
	const [weather, setWeather] = useState<Weather>(initialWeather);
	const [step, setStep] = useState<StepId | undefined>();
	const [scope, setScope] = useState<number>();
	const [wind, setWind] = useState(90);
	const [top, setTop] = useState(false);
	const format = useFormatter();
	const distance = seabedToBow(depth);
	const length =
		scope === undefined
			? chainLength(depth, weather)
			: Math.round(scope * distance * 2) / 2;
	const boatShare = boatShareOfRadius(depth, length);

	if (hideAnswer) {
		return (
			<div className="space-y-4">
				<SideView
					depth={depth}
					weather={weather}
					length={length}
					showLengths={false}
				/>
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
			<OptionButtons
				tone="night"
				label={t("view")}
				options={[
					{ value: "side", label: t("sideHeading") },
					{ value: "top", label: t("topHeading") },
				]}
				value={top ? "top" : "side"}
				onChange={(v) => setTop(v === "top")}
			/>
			{top ? (
				<SwingCircle
					boatShare={boatShare}
					wind={wind}
					showCircle
					showBearings={step === "provjeri"}
				/>
			) : (
				<SideView
					depth={depth}
					weather={weather}
					length={length}
					step={step}
					showLengths
				/>
			)}
			<div className="grid gap-3 px-2 md:grid-cols-2">
				<LabelledSlider
					label={t("depthSlider")}
					value={depth}
					{...DEPTH_RANGE}
					display={formatMetres(depth)}
					onChange={setDepth}
				/>
				<LabelledSlider
					label={t("chainSlider")}
					value={length}
					min={distance * 1.5}
					max={distance * MAX_SCOPE}
					step={0.5}
					display={
						format.number(length) +
						" m · " +
						format.number(length / distance, { maximumFractionDigits: 2 }) +
						"×"
					}
					onChange={(v) => setScope(v / distance)}
				/>
			</div>
			{top && (
				<>
					<LabelledSlider
						label={t("direction")}
						value={wind}
						min={0}
						max={360}
						display={`${wind}°`}
						onChange={setWind}
					/>
					<p className="text-sm">{t("topNote")}</p>
				</>
			)}
			<OptionButtons
				tone="night"
				label={t("weather.label")}
				options={WEATHER_OPTIONS.map(({ value, labelKey }) => ({
					value,
					label: t(labelKey),
				}))}
				value={scope === undefined ? weather : undefined}
				onChange={(v) => {
					setWeather(v);
					setScope(undefined);
				}}
			/>
			<ScopeNote depth={depth} weather={weather} />
			<p className="font-medium">{t("procedureHeading")}</p>
			<div className="flex items-start gap-2">
				<OptionButtons
					tone="night"
					className="flex-1"
					label={t("stepsLabel")}
					options={STEP_IDS.map((id) => ({
						value: id,
						label: t(`steps.${id}.label`),
					}))}
					value={step}
					onChange={(v) => {
						setStep(v);
						setTop(v === "provjeri");
					}}
					onDeselect={() => setStep(undefined)}
				/>
				<ResetButton
					onReset={() => {
						setStep(undefined);
						setTop(false);
						setScope(undefined);
						setWind(90);
						setWeather(initialWeather);
						setDepth(initialDepth);
					}}
				/>
			</div>
			<StatusBox as="p" className="text-sm" aria-live="polite">
				{step ? t(`steps.${step}.text`) : t("stepHint")}
			</StatusBox>
		</div>
	);
}
