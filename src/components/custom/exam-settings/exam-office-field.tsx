import { useId } from "react";
import OfficeNotesCard from "@/components/custom/exam-settings/office-notes-card";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import course from "@/content/voditelj-brodice";
import { getExamOffice } from "@/lib/content/course-selectors";
import { setExamOffice } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IExamOfficeFieldProps {
	className?: string;
}

// Radix Select reserves the empty string for "no value", so the "not yet" choice needs a value of its own.
const NO_OFFICE = "ne-znam";

/** The office only unlocks its candidate notes; it changes nothing else in the app. */
export default function ExamOfficeField({ className }: IExamOfficeFieldProps) {
	const { progress, update } = useProgress();
	const office = getExamOffice(course, progress.examOffice);
	const id = useId();
	const hintId = `${id}-hint`;

	function handleChange(value: string) {
		update((current) =>
			setExamOffice(current, value === NO_OFFICE ? null : value),
		);
	}

	return (
		<div className={className}>
			<Label
				htmlFor={id}
				className="block text-[0.95rem] leading-6 font-semibold"
			>
				Gdje polažeš ispit?
			</Label>
			<p id={hintId} className="text-[0.85rem] text-muted-foreground">
				Pokazat ćemo što kandidati javljaju iz tog ureda.
			</p>

			<Select value={office?.id ?? NO_OFFICE} onValueChange={handleChange}>
				<SelectTrigger
					id={id}
					aria-describedby={hintId}
					className="mt-2 w-full rounded-xl border-2 border-border bg-card px-3 text-[1rem] shadow-none data-[size=default]:h-12 dark:bg-card dark:hover:bg-card"
				>
					<SelectValue>{office?.name ?? "Ne znam još"}</SelectValue>
				</SelectTrigger>

				<SelectContent>
					<SelectItem value={NO_OFFICE} className="min-h-11 text-[1rem]">
						Ne znam još
					</SelectItem>
					{course.examOffices.map((choice) => (
						<SelectItem
							key={choice.id}
							value={choice.id}
							className="min-h-11 text-[1rem]"
						>
							{choice.name}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{office && (
				<OfficeNotesCard office={office} defaultOpen className="mt-3" />
			)}
		</div>
	);
}
