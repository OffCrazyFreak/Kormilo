import { useFormatter, useTranslations } from "use-intl";
import LabelledSlider from "../labelled-slider";

interface IEncounterTimelineProps {
	progress: number;
	onSeek: (position: number) => void;
}

export default function EncounterTimeline({
	progress,
	onSeek,
}: IEncounterTimelineProps) {
	const t = useTranslations("visuals.collision-situations");
	const format = useFormatter();
	return (
		<LabelledSlider
			min={0}
			max={100}
			value={Math.round(progress * 100)}
			display={format.number(progress, { style: "percent" })}
			label={t("progress")}
			className="px-2"
			onChange={(v) => onSeek(v / 100)}
		/>
	);
}
