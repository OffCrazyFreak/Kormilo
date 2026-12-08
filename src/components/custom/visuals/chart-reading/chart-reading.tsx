import { useState } from "react";
import { useTranslations } from "use-intl";
import ChartFigure from "@/components/custom/visuals/chart-reading/chart-figure";
import {
	CHART_PARTS,
	type ChartPart,
	SEABED,
	type Seabed,
	SYMBOL_PARTS,
	type SymbolPart,
} from "@/components/custom/visuals/chart-reading/chart-parts";
import ChartSymbolsFigure from "@/components/custom/visuals/chart-reading/chart-symbols-figure";
import SeabedSwatch from "@/components/custom/visuals/chart-reading/seabed-swatch";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import {
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const VIEWS = ["colours", "bottom", "symbols"] as const;

interface IChartReadingProps {
	/** "colours" explains the colours and numbers; "bottom" explains the seabed letters; "symbols" explains cable, pipeline and anchoring symbols. */
	view?: (typeof VIEWS)[number];
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IChartReadingProps {
	return { view: readOption(props, "view", VIEWS) };
}

export default function ChartReading({ view = "colours" }: IChartReadingProps) {
	const [part, setPart] = useState<ChartPart | undefined>(undefined);
	const [seabed, setSeabed] = useState<Seabed | undefined>(undefined);
	const [symbol, setSymbol] = useState<SymbolPart | undefined>(undefined);
	const bottom = view === "bottom";
	const symbols = view === "symbols";
	const t = useTranslations("visuals.chart-reading");

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-start">
			{symbols ? (
				<ChartSymbolsFigure
					active={symbol}
					onPick={(next) =>
						setSymbol((current) => (current === next ? undefined : next))
					}
				/>
			) : (
				<ChartFigure
					active={bottom ? "sounding" : part}
					showSeabed={bottom}
					activeSeabed={seabed}
					onPickPart={(next) =>
						setPart((current) => (current === next ? undefined : next))
					}
					onPickSeabed={(next) =>
						setSeabed((current) => (current === next ? undefined : next))
					}
				/>
			)}

			<div className="space-y-4">
				{symbols ? (
					<>
						<OptionButtons
							label={t("symbolGroup")}
							options={SYMBOL_PARTS.map((entry) => ({
								value: entry,
								label: t(`symbols.${entry}.label`),
							}))}
							value={symbol}
							onChange={setSymbol}
							onDeselect={() => setSymbol(undefined)}
						/>
						<p className="min-h-12 text-[0.95rem] leading-snug text-ink">
							{symbol ? t(`symbols.${symbol}.meaning`) : t("symbolHint")}
						</p>
					</>
				) : bottom ? (
					<>
						<OptionButtons
							label={t("letterGroup")}
							options={SEABED.map((entry) => ({
								value: entry,
								label: t(`seabed.${entry}.letter`),
							}))}
							value={seabed}
							onChange={setSeabed}
							onDeselect={() => setSeabed(undefined)}
						/>
						<div className="flex min-h-[4.5rem] items-center gap-3 text-[0.95rem] leading-snug text-ink">
							{seabed ? (
								<>
									<SeabedSwatch seabed={seabed} />
									<p>
										{t.rich("letterMeaning", {
											b: (chunks) => <strong>{chunks}</strong>,
											letter: t(`seabed.${seabed}.letter`),
											name: t(`seabed.${seabed}.name`),
											look: t(`seabed.${seabed}.look`),
										})}
									</p>
								</>
							) : (
								<p>{t("letterHint")}</p>
							)}
						</div>
					</>
				) : (
					<>
						<OptionButtons
							label={t("partGroup")}
							options={CHART_PARTS.map((entry) => ({
								value: entry,
								label: t(`parts.${entry}.label`),
							}))}
							value={part}
							onChange={setPart}
							onDeselect={() => setPart(undefined)}
						/>
						<p className="min-h-12 text-[0.95rem] leading-snug text-ink">
							{part ? t(`parts.${part}.meaning`) : t("partHint")}
						</p>
					</>
				)}
			</div>
		</div>
	);
}
