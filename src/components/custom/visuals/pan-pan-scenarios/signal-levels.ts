import { useTranslations } from "use-intl";
import {
	type CallId,
	callSteps,
	defaultFields,
} from "@/components/custom/visuals/vhf-radio-call/call-scripts";

/** The three levels of the ladder, most urgent first. */
export const SIGNAL_IDS = [
	"mayday",
	"pan-pan",
	"securite",
] as const satisfies readonly CallId[];

export type SignalId = (typeof SIGNAL_IDS)[number];

interface ISignalLevel {
	name: string;
	meaning: string;
	/** Where the call goes, from the lesson and the vhf-radio-call script. */
	channel: string;
	/** Same wording as the first step of the matching vhf-radio-call script. */
	opening: string;
	color: string;
}

const COLORS: Record<SignalId, string> = {
	mayday: "#e0322b",
	"pan-pan": "#ffb43c",
	securite: "#2f6fe4",
};

export function useSignalLevels(): Record<SignalId, ISignalLevel> {
	const t = useTranslations("visuals.pan-pan-scenarios");
	const radio = useTranslations("visuals.vhf-radio-call");

	function buildLevel(id: SignalId): ISignalLevel {
		return {
			name: radio(`calls.${id}.name`),
			meaning: t(`meanings.${id}`),
			channel: t(`channels.${id}`),
			opening: callSteps(id, defaultFields(id, radio), radio)[0]?.line ?? "",
			color: COLORS[id],
		};
	}

	return {
		mayday: buildLevel("mayday"),
		"pan-pan": buildLevel("pan-pan"),
		securite: buildLevel("securite"),
	};
}
