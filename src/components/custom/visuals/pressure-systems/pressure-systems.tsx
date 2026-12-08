import { useState } from "react";
import PressureMap from "@/components/custom/visuals/pressure-systems/pressure-map";
import {
	type PressureSystem,
	type PressureTrend,
	SYSTEM_INFO,
	SYSTEMS,
	TREND_TEXT,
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
	const info = SYSTEM_INFO[selectedSystem];
	const showMap = view !== "trend";
	const showTrend = view !== "map";

	return (
		<div className="space-y-8">
			{showMap && (
				<section className="space-y-4">
					{!hideAnswer && (
						<OptionButtons
							label="Sustav tlaka"
							options={SYSTEMS.map((id) => ({
								value: id,
								label: `${SYSTEM_INFO[id].name} (${SYSTEM_INFO[id].letter})`,
							}))}
							value={selectedSystem}
							onChange={setSelectedSystem}
						/>
					)}

					<div className="mx-auto max-w-md">
						<PressureMap system={selectedSystem} hideArrows={hideAnswer} />
					</div>

					{!hideAnswer && (
						<StatusBox className="text-[0.9rem] leading-relaxed">
							<p className="font-serif text-lg">
								{info.name}: {info.pressure}
							</p>
							<p>
								Kruži {info.rotation} (sjeverna polutka). Vrijeme:{" "}
								{info.weather}.
							</p>
							<p className="mt-1 text-ink/70">{info.flow}</p>
						</StatusBox>
					)}
				</section>
			)}

			{showTrend && (
				<section className="space-y-4">
					{!hideAnswer && (
						<OptionButtons
							label="Kretanje tlaka"
							options={TRENDS.map((id) => ({
								value: id,
								label: TREND_TEXT[id].label,
							}))}
							value={selectedTrend}
							onChange={setSelectedTrend}
						/>
					)}

					<div className="mx-auto max-w-md">
						<TrendChart trend={selectedTrend} hideAnswer={hideAnswer} />
					</div>

					{!hideAnswer && (
						<StatusBox className="text-[0.9rem] leading-relaxed">
							<p>{TREND_TEXT[selectedTrend].text}</p>
							<p className="mt-1 text-[0.8rem] text-ink/70">
								Crtež je okviran, bez točnih vrijednosti. Prati kako se tlak
								mijenja, a ne koliki je: bilježi barometar svakih nekoliko sati.
							</p>
						</StatusBox>
					)}
				</section>
			)}
		</div>
	);
}
