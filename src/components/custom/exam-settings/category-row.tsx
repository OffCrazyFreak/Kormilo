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
import type { ExamLevel } from "@/content/course-types";
import { setTargetLevel } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

const LEVEL_CHOICES: ExamLevel[] = ["A", "B"];

/** The category as a settings row: its letter on the right, a list of both categories when tapped. */
export default function CategoryRow() {
	const { progress, update } = useProgress();
	const t = useTranslations("settings.category");
	const tShell = useTranslations("appShell");
	const id = useId();

	function handleChange(value: string) {
		const choice = LEVEL_CHOICES.find((level) => level === value);

		if (choice) {
			update((current) => setTargetLevel(current, choice));
		}
	}

	return (
		<SettingRow title={tShell("levelForm.category")} controlId={id}>
			<Select value={progress.targetLevel ?? ""} onValueChange={handleChange}>
				<SelectTrigger id={id} className={SETTING_VALUE_CLASS}>
					<SelectValue placeholder={t("choose")}>
						{progress.targetLevel}
					</SelectValue>
				</SelectTrigger>

				<SelectContent align="end">
					{LEVEL_CHOICES.map((level) => (
						<SelectItem
							key={level}
							value={level}
							className="min-h-11 text-[1rem]"
						>
							{tShell("categoryName", { level })}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</SettingRow>
	);
}
