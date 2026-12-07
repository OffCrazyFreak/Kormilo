import DirectionPicker from "@/components/custom/visuals/wind-current-arrows/direction-picker";
import StreamScene from "@/components/custom/visuals/wind-current-arrows/stream-scene";
import {
	type Direction,
	describeStream,
	type StreamKind,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";

interface IStreamPanelProps {
	kind: StreamKind;
	named: Direction;
	onChange: (value: Direction) => void;
	hideAnswer: boolean;
}

const TITLE: Record<StreamKind, string> = {
	wind: "Vjetar",
	current: "Struja",
};

export default function StreamPanel({
	kind,
	named,
	onChange,
	hideAnswer,
}: IStreamPanelProps) {
	const stream = describeStream(kind, named);
	const label = hideAnswer
		? `${TITLE[kind]} i brodica koja plovi prema istoku`
		: `${stream.name}. ${stream.origin} Brodica plovi prema istoku. ${stream.effect}`;

	return (
		<div className="min-w-0 space-y-2">
			<p className="font-serif text-lg">{TITLE[kind]}</p>

			<StreamScene
				kind={kind}
				named={named}
				label={label}
				hideAnswer={hideAnswer}
			/>

			{!hideAnswer && (
				<DirectionPicker
					label={`Smjer: ${TITLE[kind].toLowerCase()}`}
					value={named}
					onChange={onChange}
				/>
			)}
		</div>
	);
}
