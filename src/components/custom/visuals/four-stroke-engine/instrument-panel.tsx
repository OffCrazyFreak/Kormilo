import { useState } from "react";
import { useTranslations } from "use-intl";
import Gauge from "@/components/custom/visuals/four-stroke-engine/gauge";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";

const GAUGES = [
	{ id: "oil", normal: [0.4, 0.75] as [number, number] },
	{ id: "temperature", normal: [0.35, 0.65] as [number, number] },
	{ id: "rpm", normal: [0.15, 0.8] as [number, number] },
	{ id: "voltage", normal: [0.45, 0.7] as [number, number] },
	{ id: "fuel", normal: [0.25, 1] as [number, number] },
] as const;

type GaugeId = (typeof GAUGES)[number]["id"];

/** Needle positions on each gauge in every situation. */
const SITUATIONS = {
	normal: { oil: 0.58, temperature: 0.5, rpm: 0.45, voltage: 0.58, fuel: 0.7 },
	overheating: {
		oil: 0.55,
		temperature: 0.92,
		rpm: 0.5,
		voltage: 0.58,
		fuel: 0.7,
	},
	"oil-pressure": {
		oil: 0.12,
		temperature: 0.55,
		rpm: 0.45,
		voltage: 0.58,
		fuel: 0.7,
	},
	charging: {
		oil: 0.58,
		temperature: 0.5,
		rpm: 0.45,
		voltage: 0.25,
		fuel: 0.7,
	},
} satisfies Record<string, Record<GaugeId, number>>;

type SituationId = keyof typeof SITUATIONS;

/** Engine instrument panel with unnumbered green bands, and what each typical fault looks like. */
export default function InstrumentPanel() {
	const t = useTranslations("visuals.four-stroke-engine");
	const [situation, setSituation] = useState<SituationId>("normal");
	const current = SITUATIONS[situation];

	return (
		<div className="space-y-4">
			<OptionButtons
				tone="night"
				label={t("panel.situationLabel")}
				options={(Object.keys(SITUATIONS) as SituationId[]).map((id) => ({
					value: id,
					label: t(`situations.${id}.label`),
				}))}
				value={situation}
				onChange={setSituation}
			/>

			<div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
				{GAUGES.map((gauge) => (
					<Gauge
						key={gauge.id}
						name={t(`gauges.${gauge.id}.name`)}
						unit={gauge.id === "fuel" ? "" : t(`gauges.${gauge.id}.unit`)}
						value={current[gauge.id]}
						normal={gauge.normal}
					/>
				))}
			</div>

			<StatusBox
				as="p"
				className="text-[0.92rem] leading-relaxed"
				aria-live="polite"
			>
				{t(`situations.${situation}.text`)}
			</StatusBox>
			<p className="text-[0.8rem] leading-relaxed text-ink/70">
				{t("panel.footnote")}
			</p>
		</div>
	);
}
