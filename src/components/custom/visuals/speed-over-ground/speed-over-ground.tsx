import { useState } from "react";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readNumber,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import SogFigure from "@/components/custom/visuals/speed-over-ground/sog-figure";
import {
	CURRENT_RANGE,
	CURRENT_SIDE_LABELS,
	CURRENT_SIDES,
	type CurrentSide,
	computeSpeeds,
	LOG_RANGE,
} from "@/components/custom/visuals/speed-over-ground/sog-math";
import SogSlider from "@/components/custom/visuals/speed-over-ground/sog-slider";
import {
	figureLabel,
	summaryLine,
} from "@/components/custom/visuals/speed-over-ground/sog-summary";

interface ISpeedOverGroundProps {
	current?: CurrentSide;
	/** Speed through water the log shows, in knots. */
	speed?: number;
	currentSpeed?: number;
	/** Question media: the boat, the log and the current, with no GPS arrow or result. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): ISpeedOverGroundProps {
	return {
		current: readOption(props, "current", CURRENT_SIDES),
		speed: readNumber(props, "speed", LOG_RANGE),
		currentSpeed: readNumber(props, "currentSpeed", CURRENT_RANGE),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function SpeedOverGround({
	current,
	speed,
	currentSpeed,
	hideAnswer = false,
}: ISpeedOverGroundProps) {
	const [side, setSide] = useState<CurrentSide>(current ?? "pramac");
	const [log, setLog] = useState(speed ?? 6);
	const [drift, setDrift] = useState(currentSpeed ?? 2);
	const speeds = computeSpeeds(log, drift, side);

	if (hideAnswer) {
		return (
			<SogFigure
				speeds={speeds}
				side={side}
				hideGround
				label={figureLabel(log, drift, side, undefined)}
			/>
		);
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label="Struja dolazi"
				options={CURRENT_SIDES.map((id) => ({
					value: id,
					label: CURRENT_SIDE_LABELS[id],
				}))}
				value={side}
				onChange={setSide}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<SogFigure
					speeds={speeds}
					side={side}
					hideGround={false}
					label={figureLabel(log, drift, side, speeds)}
				/>

				<div className="space-y-3">
					<SogSlider
						label="Brzinomjer (log), kroz vodu"
						value={log}
						range={LOG_RANGE}
						onChange={setLog}
					/>
					<SogSlider
						label="Struja"
						value={drift}
						range={CURRENT_RANGE}
						onChange={setDrift}
					/>

					<StatusBox className="text-[0.9rem] leading-relaxed">
						<p className="font-semibold">
							{summaryLine(log, drift, side, speeds)}
						</p>
						{side !== "bok" && (
							<p className="mt-1 text-ink/70">
								Log ne vidi struju, GPS je vidi. Za vrijeme dolaska računaj s
								brzinom preko dna.
							</p>
						)}
					</StatusBox>
				</div>
			</div>
		</div>
	);
}
