import { useTranslations } from "use-intl";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface IWaterLegendProps {
	fresh: boolean;
}

function Swatch({ color, label }: { color: string; label: string }) {
	return (
		<span className="inline-flex items-center gap-2">
			<span
				aria-hidden
				className="size-3 rounded-full dark:ring-1 dark:ring-ink/70"
				style={{ backgroundColor: color }}
			/>
			{label}
		</span>
	);
}

export default function WaterLegend({ fresh }: IWaterLegendProps) {
	const t = useTranslations("visuals.cooling-circuit.legend");

	return (
		<p className="flex flex-wrap gap-x-4 gap-y-1 text-[0.85rem] font-medium">
			<Swatch color={PALETTE.ocean} label={t("sea")} />
			{fresh && <Swatch color={SIGNAL.red} label={t("fresh")} />}
		</p>
	);
}
