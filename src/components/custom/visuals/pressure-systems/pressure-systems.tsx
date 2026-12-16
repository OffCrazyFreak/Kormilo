import { useState } from "react";
import { useTranslations } from "use-intl";
import PressureMap from "@/components/custom/visuals/pressure-systems/pressure-map";
import {
	type PressureSystem,
	type PressureTrend,
	SYSTEMS,
	TRENDS,
} from "@/components/custom/visuals/pressure-systems/pressure-math";
import TrendChart from "@/components/custom/visuals/pressure-systems/trend-chart";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const VIEWS = ["map", "trend"] as const;

interface IPressureSystemsProps {
	system?: PressureSystem;
	trend?: PressureTrend;
	/** Shows only the map or only the barometer curve; both when left out. */
	view?: (typeof VIEWS)[number];
	/** Question media: the drawing only, with no arrows, rotation words or weather text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IPressureSystemsProps {
	return {
		system: readOption(props, "system", SYSTEMS),
		trend: readOption(props, "trend", TRENDS),
		view: readOption(props, "view", VIEWS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function PressureSystems({
	system = "ciklona",
	trend = "nagli",
	view,
	hideAnswer = false,
}: IPressureSystemsProps) {
	const [selectedSystem, setSelectedSystem] = useState(system);
	const [selectedTrend, setSelectedTrend] = useState(trend);
	const t = useTranslations("visuals.pressure-systems");
	const showMap = view !== "trend";
	const showTrend = view !== "map";

	return (
		<div className="space-y-8">
			{showMap && (
				<section className="space-y-4">
					{!hideAnswer && (
						<OptionButtons
							label={t("systemGroup")}
							options={SYSTEMS.map((id) => ({
								value: id,
								label: t(`systems.${id}.option`),
							}))}
							value={selectedSystem}
							onChange={setSelectedSystem}
						/>
					)}

					<div className="mx-auto max-w-2xl">
						<PressureMap system={selectedSystem} hideArrows={hideAnswer} />
					</div>

					{!hideAnswer && (
						<StatusBox className="text-[0.9rem] leading-relaxed">
							<p className="font-serif text-lg">
								{t(`systems.${selectedSystem}.title`)}
							</p>
							<p>{t(`systems.${selectedSystem}.summary`)}</p>
							<p className="mt-1 text-ink/70">
								{t(`systems.${selectedSystem}.flow`)}
							</p>
						</StatusBox>
					)}
				</section>
			)}

			{showTrend && (
				<section className="space-y-4">
					{!hideAnswer && (
						<OptionButtons
							label={t("trendGroup")}
							options={TRENDS.map((id) => ({
								value: id,
								label: t(`trends.${id}.label`),
							}))}
							value={selectedTrend}
							onChange={setSelectedTrend}
						/>
					)}

					<div className="mx-auto max-w-2xl">
						<TrendChart trend={selectedTrend} hideAnswer={hideAnswer} />
					</div>

					{!hideAnswer && (
						<StatusBox className="text-[0.9rem] leading-relaxed">
							<p>{t(`trends.${selectedTrend}.text`)}</p>
							<p className="mt-1 text-[0.8rem] text-ink/70">{t("trendNote")}</p>
						</StatusBox>
					)}
				</section>
			)}
		</div>
	);
}
