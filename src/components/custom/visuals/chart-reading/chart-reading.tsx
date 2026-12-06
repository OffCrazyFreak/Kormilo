import { useState } from "react";
import ChartFigure from "@/components/custom/visuals/chart-reading/chart-figure";
import {
	CHART_PARTS,
	type ChartPart,
	PART_INFO,
	SEABED,
	type SeabedLetter,
	SYMBOL_INFO,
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

export interface IChartReadingProps {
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
	const [letter, setLetter] = useState<SeabedLetter | undefined>(undefined);
	const [symbol, setSymbol] = useState<SymbolPart | undefined>(undefined);
	const bottom = view === "bottom";
	const symbols = view === "symbols";
	const picked = SEABED.find((entry) => entry.letter === letter);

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
					activeLetter={letter}
					onPickPart={(next) =>
						setPart((current) => (current === next ? undefined : next))
					}
					onPickLetter={(next) =>
						setLetter((current) => (current === next ? undefined : next))
					}
				/>
			)}

			<div className="space-y-3">
				{symbols ? (
					<>
						<OptionButtons
							label="Znak na karti"
							options={SYMBOL_PARTS.map((entry) => ({
								value: entry,
								label: SYMBOL_INFO[entry].label,
							}))}
							value={symbol}
							onChange={setSymbol}
							onDeselect={() => setSymbol(undefined)}
						/>
						<p className="min-h-12 text-[0.95rem] leading-snug text-ink">
							{symbol
								? SYMBOL_INFO[symbol].meaning
								: "Dodirni znak i vidiš što znači na karti."}
						</p>
					</>
				) : bottom ? (
					<>
						<OptionButtons
							label="Slovo vrste dna"
							options={SEABED.map((entry) => ({
								value: entry.letter,
								label: entry.letter,
							}))}
							value={letter}
							onChange={setLetter}
							onDeselect={() => setLetter(undefined)}
						/>
						<div className="flex min-h-[4.5rem] items-center gap-3 text-[0.95rem] leading-snug text-ink">
							{picked ? (
								<>
									<SeabedSwatch letter={picked.letter} />
									<p className="m-0">
										<strong>{picked.letter}</strong> je {picked.name}.{" "}
										{picked.look}
									</p>
								</>
							) : (
								<p className="m-0">
									Slovo uz dubinu kaže od čega je dno. Dodirni slovo i vidiš što
									znači, a na karti se istakne taj broj.
								</p>
							)}
						</div>
					</>
				) : (
					<>
						<OptionButtons
							label="Dio karte"
							options={CHART_PARTS.map((entry) => ({
								value: entry,
								label: PART_INFO[entry].label,
							}))}
							value={part}
							onChange={setPart}
							onDeselect={() => setPart(undefined)}
						/>
						<p className="min-h-12 text-[0.95rem] leading-snug text-ink">
							{part
								? PART_INFO[part].meaning
								: "Dodirni dio karte i vidiš što znači na slici."}
						</p>
					</>
				)}
			</div>
		</div>
	);
}
