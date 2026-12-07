import FixFigure from "@/components/custom/visuals/bearing-fix/fix-figure";
import FixMode from "@/components/custom/visuals/bearing-fix/fix-mode";
import {
	RULE_EXAMPLE_IDS,
	RULE_EXAMPLES,
	type RuleExampleId,
} from "@/components/custom/visuals/bearing-fix/rule-examples";
import RuleFigure from "@/components/custom/visuals/bearing-fix/rule-figure";
import RuleMode from "@/components/custom/visuals/bearing-fix/rule-mode";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const MODES = ["rule", "fix"] as const;

export interface IBearingFixProps {
	/** "rule": the 45 and 90 degree rule on one lighthouse; "fix": two simultaneous bearings. */
	mode?: (typeof MODES)[number];
	/** Which worked example the rule uses: the lesson's (9 kn, 20 min) or question 033's (8 kn, 30 min). */
	example?: RuleExampleId;
	/** Question media: only the drawing, with no distance, position or explanation. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBearingFixProps {
	return {
		mode: readOption(props, "mode", MODES),
		example: readOption(props, "example", RULE_EXAMPLE_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function BearingFix({
	mode = "rule",
	example = "lesson",
	hideAnswer = false,
}: IBearingFixProps) {
	const numbers = RULE_EXAMPLES[example];

	if (mode === "fix") {
		return hideAnswer ? (
			<FixFigure lines={2} showPosition={false} showLabels={false} />
		) : (
			<FixMode />
		);
	}

	if (hideAnswer) {
		return (
			<RuleFigure
				example={numbers}
				minute={numbers.runMinutes}
				showDistances={false}
			/>
		);
	}

	return <RuleMode example={numbers} />;
}
