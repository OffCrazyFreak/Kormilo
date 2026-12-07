import type { ChangeEvent } from "react";
import OfficeNotesCard from "@/components/custom/exam-settings/office-notes-card";
import course from "@/content/voditelj-brodice";
import { getExamOffice } from "@/lib/content/course-selectors";
import { setExamOffice } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IExamOfficeFieldProps {
	className?: string;
}

/** The office only unlocks its candidate notes; it changes nothing else in the app. */
export default function ExamOfficeField({ className }: IExamOfficeFieldProps) {
	const { progress, update } = useProgress();
	const office = getExamOffice(course, progress.examOffice);

	function handleChange(event: ChangeEvent<HTMLSelectElement>) {
		const value = event.target.value;

		update((current) => setExamOffice(current, value === "" ? null : value));
	}

	return (
		<div className={className}>
			<label className="block">
				<span className="text-[0.95rem] font-semibold">
					Gdje polažeš ispit?
				</span>
				<span className="block text-[0.85rem] text-muted-foreground">
					Pokazat ćemo što kandidati javljaju iz tog ureda.
				</span>
				<select
					value={office?.id ?? ""}
					onChange={handleChange}
					className="mt-2 h-12 w-full rounded-xl border-2 border-border bg-card px-3 text-[1rem] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
				>
					<option value="">Ne znam još</option>
					{course.examOffices.map((choice) => (
						<option key={choice.id} value={choice.id}>
							{choice.name}
						</option>
					))}
				</select>
			</label>

			{office && (
				<OfficeNotesCard office={office} defaultOpen className="mt-3" />
			)}
		</div>
	);
}
