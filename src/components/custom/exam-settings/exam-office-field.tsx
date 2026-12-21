import { useId } from "react";
import { useTranslations } from "use-intl";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { SETTING_VALUE_CLASS } from "@/components/custom/settings-list/setting-value-class";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import useCourse from "@/lib/content/course-context";
import { getExamOffice } from "@/lib/content/course-selectors";
import { setExamOffice } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

// Radix Select reserves the empty string for "no value", so the "not yet" choice needs a value of its own.
const NO_OFFICE = "ne-znam";

/** The office only unlocks its candidate notes; it changes nothing else in the app. */
export default function ExamOfficeField() {
	const course = useCourse();

	const { progress, update } = useProgress();
	const office = getExamOffice(course, progress.examOffice);
	const id = useId();
	const t = useTranslations("examSettings.office");

	if (!course.examOffices.length) return null;

	function handleChange(value: string) {
		update((current) =>
			setExamOffice(current, value === NO_OFFICE ? null : value),
		);
	}

	return (
		<SettingRow title={t("label")} description={t("hint")} controlId={id}>
			<Select value={office?.id ?? NO_OFFICE} onValueChange={handleChange}>
				<SelectTrigger id={id} className={SETTING_VALUE_CLASS}>
					<SelectValue>{office?.name ?? t("unknown")}</SelectValue>
				</SelectTrigger>

				<SelectContent align="end">
					<SelectItem value={NO_OFFICE} className="min-h-11 text-[1rem]">
						{t("unknown")}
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
		</SettingRow>
	);
}
