import { Check, X } from "lucide-react";
import type { ChangeEvent } from "react";
import { useTranslations } from "use-intl";
import type { OptionFeedback } from "@/components/custom/question/grade-answer";
import type { IAnswerOption } from "@/content/types";
import { cn } from "@/lib/utils";

interface IAnswerOptionProps {
	option: IAnswerOption;
	name: string;
	marker: string | null;
	multiple: boolean;
	checked: boolean;
	/** Set once the answer is checked; the option then shows whether it was right. */
	feedback: OptionFeedback | null;
	onToggle: (optionId: string, checked: boolean) => void;
	/** A list item with no input, for a finished answer that can no longer change. */
	readOnly?: boolean;
}

const RIGHT_NOTE = "text-emerald-700 dark:text-emerald-400";

const RIGHT_LOOK = {
	root: "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40",
	box: "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-600 dark:text-white",
	icon: <Check className="size-4" />,
	noteTone: RIGHT_NOTE,
};

const FEEDBACK_LOOKS = {
	"correct-chosen": { ...RIGHT_LOOK, noteKey: "correctChosen" },
	"correct-missed": { ...RIGHT_LOOK, noteKey: "correctMissed" },
	"correct-skipped": {
		root: "border-dashed border-emerald-600",
		box: "border-emerald-600 dark:border-emerald-600",
		icon: null,
		noteTone: RIGHT_NOTE,
		noteKey: "correctSkipped",
	},
	"wrong-chosen": {
		root: "border-rose-600 bg-rose-50 dark:bg-rose-950/40",
		box: "border-rose-600 bg-rose-600 text-white dark:border-rose-600 dark:text-white",
		icon: <X className="size-4" />,
		noteTone: "text-rose-700 dark:text-rose-400",
		noteKey: "wrongChosen",
	},
	neutral: {
		root: "border-border opacity-75",
		box: null,
		icon: undefined,
		noteTone: null,
		noteKey: null,
	},
} as const;

export default function AnswerOption({
	option,
	name,
	marker,
	multiple,
	checked,
	feedback,
	onToggle,
	readOnly = false,
}: IAnswerOptionProps) {
	const Root = readOnly ? "li" : "label";
	const t = useTranslations("question.note");
	const look = feedback ? FEEDBACK_LOOKS[feedback] : null;

	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		onToggle(option.id, event.target.checked);
	}

	return (
		<Root
			className={cn(
				"flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 bg-card px-4 py-3 text-[1rem] leading-snug transition-colors",
				"has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
				feedback === null &&
					!checked &&
					"border-border hover:border-ocean/45 hover:bg-tint/60 dark:hover:bg-accent dark:hover:border-[#4cc2ff]/50",
				feedback === null &&
					checked &&
					"border-emphasis bg-tint dark:bg-accent",
				look && "cursor-default",
				look?.root,
			)}
		>
			{!readOnly && (
				<input
					type={multiple ? "checkbox" : "radio"}
					name={name}
					value={option.id}
					checked={checked}
					disabled={feedback !== null}
					onChange={handleChange}
					className="sr-only"
				/>
			)}

			<span
				aria-hidden="true"
				className={cn(
					"grid size-8 shrink-0 place-items-center border-2 font-mono text-[0.8rem] font-semibold",
					multiple ? "rounded-lg" : "rounded-full",
					checked
						? "border-mark-border bg-mark text-mark-foreground"
						: "border-ink/25 text-ocean dark:text-[#4cc2ff] dark:border-white/20",
					look?.box,
				)}
			>
				{look?.icon === undefined ? marker : look.icon}
			</span>

			<span className="min-w-0 flex-1">
				<span className="block">{option.text}</span>

				{look?.noteKey && (
					<span
						className={cn(
							"mt-1 block text-[0.8rem] font-semibold",
							look.noteTone,
						)}
					>
						{t(look.noteKey)}
					</span>
				)}
			</span>
		</Root>
	);
}
