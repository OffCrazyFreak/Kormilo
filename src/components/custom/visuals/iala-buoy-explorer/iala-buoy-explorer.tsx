import { useState } from "react";
import { useTranslations } from "use-intl";
import { useDescribePass } from "@/components/custom/visuals/iala-buoy-explorer/describe-pass";
import PassDiagram, {
	type Direction,
} from "@/components/custom/visuals/iala-buoy-explorer/pass-diagram";
import {
	MARK_IDS,
	MARKS,
	type MarkGroup,
	type MarkId,
} from "@/components/custom/visuals/shared/buoy/buoy-marks";
import MarkScene from "@/components/custom/visuals/shared/buoy/mark-scene";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import SignalExercise from "../shared/light/signal-exercise";

const CARDINALS = ["north", "east", "south", "west"] as const;
const FOCUSES = ["all", "lateral", "other"] as const;
const DIRECTIONS = ["inbound", "outbound"] as const;

type Focus = (typeof FOCUSES)[number];

interface IIalaBuoyExplorerProps {
	/** "lateral" shows only lateral marks, "other" the marks besides lateral and cardinal. */
	focus?: Focus;
	mark?: MarkId;
	direction?: Direction;
	/** Question media: the mark only, with no name, meaning or passing side. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IIalaBuoyExplorerProps {
	return {
		focus: readOption(props, "focus", FOCUSES),
		mark: readOption(props, "mark", MARK_IDS),
		direction: readOption(props, "direction", DIRECTIONS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

const FOCUS_GROUPS: Record<Focus, MarkGroup[]> = {
	all: [
		"lateral",
		"cardinal",
		"isolated-danger",
		"safe-water",
		"special",
		"new-danger",
	],
	lateral: ["lateral"],
	other: ["isolated-danger", "safe-water", "special", "new-danger"],
};

const SHORT_NAME_IDS = [
	"port",
	"starboard",
	"preferred-channel-starboard",
	"preferred-channel-port",
	"north",
	"east",
	"south",
	"west",
] as const;

function hasShortName(id: MarkId): id is (typeof SHORT_NAME_IDS)[number] {
	return (SHORT_NAME_IDS as readonly MarkId[]).includes(id);
}

export default function IalaBuoyExplorer({
	focus = "all",
	mark: initialMark,
	direction: initialDirection = "inbound",
	hideAnswer = false,
}: IIalaBuoyExplorerProps) {
	const groups =
		initialMark && focus === "all" ? FOCUS_GROUPS.all : FOCUS_GROUPS[focus];
	const [markId, setMarkId] = useState<MarkId>(
		initialMark ??
			MARK_IDS.find((id) => MARKS[id].group === groups[0]) ??
			"port",
	);
	const [daylight, setDaylight] = useState(82);
	const [direction, setDirection] = useState<Direction>(initialDirection);
	const mark = MARKS[markId];
	const siblings = MARK_IDS.filter((id) => MARKS[id].group === mark.group);
	const t = useTranslations("visuals.iala-buoy-explorer");
	const tMarks = useTranslations("visuals.shared-buoy.marks");
	const describePass = useDescribePass();
	const pass = describePass(mark, direction);

	function selectGroup(group: MarkGroup) {
		setMarkId(MARK_IDS.find((id) => MARKS[id].group === group) ?? markId);
	}

	if (hideAnswer) {
		return (
			<div className="mx-auto max-w-md">
				<MarkScene mark={mark} hideName />
			</div>
		);
	}

	const explorer = (
		<div className="space-y-4">
			{groups.length > 1 && (
				<OptionButtons
					label={t("groupGroup")}
					options={groups.map((group) => ({
						value: group,
						label: t(`groups.${group}`),
					}))}
					value={mark.group}
					onChange={selectGroup}
				/>
			)}

			{siblings.length > 1 && (
				<OptionButtons
					label={t("markGroup")}
					options={siblings.map((id) => ({
						value: id,
						label: hasShortName(id)
							? t(`shortNames.${id}`)
							: tMarks(`${id}.name`),
					}))}
					value={markId}
					onChange={setMarkId}
				/>
			)}

			<div className="grid gap-4">
				<MarkScene
					key={mark.id}
					mark={mark}
					daylight={daylight}
					onDaylight={setDaylight}
				/>

				<div className="grid gap-3 md:grid-cols-2">
					<div>
						<p className="font-mono text-[0.7rem] tracking-[0.14em] text-ocean uppercase">
							{t("region")}
						</p>
						<h3 className="mt-1 font-serif text-xl leading-tight">
							{tMarks(`${mark.id}.name`)}
						</h3>
						<p className="mt-1 text-[0.92rem] leading-relaxed text-ink/80">
							{tMarks(`${mark.id}.meaning`)}
						</p>
					</div>

					<dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-[0.88rem]">
						<dt className="text-ink/60">{t("color")}</dt>
						<dd>{tMarks(`${mark.id}.color`)}</dd>
						<dt className="text-ink/60">{t("topmark")}</dt>
						<dd>{tMarks(`${mark.id}.topmark`)}</dd>
						<dt className="text-ink/60">{t("light")}</dt>
						<dd className="font-mono">
							{mark.light}
							{mark.lightAlt && (
								<span className="text-ink/60">
									{` ${t("alternativeLight", { light: mark.lightAlt })}`}
								</span>
							)}
						</dd>
					</dl>

					<StatusBox className="md:col-span-2">
						{mark.group === "lateral" && (
							<OptionButtons
								label={t("directionGroup")}
								options={[
									{ value: "inbound", label: t("directions.inbound") },
									{ value: "outbound", label: t("directions.outbound") },
								]}
								value={direction}
								onChange={setDirection}
								className="mb-3"
							/>
						)}
						<p className="text-[0.9rem] font-semibold">{t("passTitle")}</p>
						<p className="text-[0.9rem]">{pass}</p>
						<div className="mt-3 aspect-square max-h-64 w-full">
							<PassDiagram mark={mark} direction={direction} pass={pass} />
						</div>
					</StatusBox>
				</div>
			</div>
		</div>
	);
	if (focus !== "all") return explorer;
	return (
		<SignalExercise
			options={CARDINALS}
			prompt={t("prompt")}
			label={(id) => tMarks(`${id}.name`)}
			renderSignal={(id) => (
				<MarkScene
					mark={MARKS[id]}
					quiz
					daylight={daylight}
					onDaylight={setDaylight}
				/>
			)}
		>
			{explorer}
		</SignalExercise>
	);
}
