import { useTranslations } from "use-intl";
import DirectionPicker from "@/components/custom/visuals/wind-current-arrows/direction-picker";
import StreamScene from "@/components/custom/visuals/wind-current-arrows/stream-scene";
import { useStreamText } from "@/components/custom/visuals/wind-current-arrows/use-stream-text";
import type {
	Direction,
	StreamKind,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";

interface IStreamPanelProps {
	kind: StreamKind;
	named: Direction;
	onChange: (value: Direction) => void;
	hideAnswer: boolean;
}

export default function StreamPanel({
	kind,
	named,
	onChange,
	hideAnswer,
}: IStreamPanelProps) {
	const t = useTranslations("visuals.wind-current-arrows");
	const describeStream = useStreamText();
	const label = hideAnswer
		? t("hiddenPanelLabel", { kind })
		: t("panelLabel", describeStream(kind, named));

	return (
		<div className="min-w-0 space-y-2">
			<p className="font-serif text-lg">{t(`titles.${kind}`)}</p>

			<StreamScene
				kind={kind}
				named={named}
				label={label}
				hideAnswer={hideAnswer}
			/>

			{!hideAnswer && (
				<DirectionPicker
					label={t("directionLabel", { kind })}
					value={named}
					onChange={onChange}
				/>
			)}
		</div>
	);
}
