import type { useTranslations } from "use-intl";
import { spellAloud } from "@/components/custom/visuals/phonetic-alphabet/phonetic-data";
import type messages from "@/messages/hr/visuals/vhf-radio-call.json";

export const CALL_IDS = ["mayday", "pan-pan", "securite", "routine"] as const;

export type CallId = (typeof CALL_IDS)[number];

export interface ICallFields {
	vessel: string;
	callSign: string;
	position: string;
	problem: string;
	help: string;
	people: string;
}

type CallTranslator = ReturnType<
	typeof useTranslations<"visuals.vhf-radio-call">
>;

export function defaultFields(call: CallId, t: CallTranslator): ICallFields {
	return {
		vessel: t("defaultVessel"),
		callSign: "9A2817",
		position: t(`calls.${call}.defaults.position`),
		problem: t(`calls.${call}.defaults.problem`),
		help: call === "securite" ? "" : t(`calls.${call}.defaults.help`),
		people:
			call === "mayday" || call === "pan-pan"
				? t(`calls.${call}.defaults.people`)
				: "",
	};
}

export type StepId = keyof typeof messages.steps;

interface IStepSetup {
	id: StepId;
	channel: number;
	power: "1 W" | "25 W";
	/** Someone else speaking, e.g. the marina answering. */
	reply?: boolean;
}

interface ICallScript {
	/** Which fields the learner can edit for this call. */
	fields: (keyof ICallFields)[];
	steps: IStepSetup[];
}

export const CALL_SCRIPTS: Record<CallId, ICallScript> = {
	mayday: {
		fields: ["vessel", "callSign", "position", "problem", "help", "people"],
		steps: [
			{ id: "maydaySignal", channel: 16, power: "25 W" },
			{ id: "maydayCaller", channel: 16, power: "25 W" },
			{ id: "maydayRepeat", channel: 16, power: "25 W" },
			{ id: "maydayPosition", channel: 16, power: "25 W" },
			{ id: "maydayDanger", channel: 16, power: "25 W" },
			{ id: "maydayHelp", channel: 16, power: "25 W" },
			{ id: "maydayPeople", channel: 16, power: "25 W" },
			{ id: "maydayEnd", channel: 16, power: "25 W" },
		],
	},
	"pan-pan": {
		fields: ["vessel", "callSign", "position", "problem", "help", "people"],
		steps: [
			{ id: "panSignal", channel: 16, power: "25 W" },
			{ id: "panAddressee", channel: 16, power: "25 W" },
			{ id: "panCaller", channel: 16, power: "25 W" },
			{ id: "panPosition", channel: 16, power: "25 W" },
			{ id: "panProblem", channel: 16, power: "25 W" },
			{ id: "panHelp", channel: 16, power: "25 W" },
			{ id: "panPeople", channel: 16, power: "25 W" },
			{ id: "panEnd", channel: 16, power: "25 W" },
		],
	},
	securite: {
		fields: ["vessel", "position", "problem"],
		steps: [
			{ id: "securiteSignal", channel: 16, power: "25 W" },
			{ id: "securiteAddressee", channel: 16, power: "25 W" },
			{ id: "securiteCaller", channel: 16, power: "25 W" },
			{ id: "securiteListen", channel: 16, power: "25 W" },
			{ id: "securiteWorking", channel: 72, power: "25 W" },
			{ id: "securiteWarning", channel: 72, power: "25 W" },
			{ id: "securiteEnd", channel: 72, power: "25 W" },
		],
	},
	routine: {
		fields: ["vessel", "position", "problem", "help"],
		steps: [
			{ id: "routineCall", channel: 17, power: "1 W" },
			{ id: "routineAnswer", channel: 17, power: "1 W", reply: true },
			{ id: "routineRequest", channel: 17, power: "1 W" },
			{ id: "routineReply", channel: 17, power: "1 W", reply: true },
			{ id: "routineConfirm", channel: 17, power: "1 W" },
		],
	},
};

/** The call as it is said: every step with its title and line, filled in with the learner's details. */
export function callSteps(
	call: CallId,
	fields: ICallFields,
	t: CallTranslator,
) {
	const values = { ...fields, spelledCallSign: spellAloud(fields.callSign) };

	return CALL_SCRIPTS[call].steps.map((step) => ({
		...step,
		title: t(`steps.${step.id}.title`),
		line: t(`steps.${step.id}.line`, values),
	}));
}
