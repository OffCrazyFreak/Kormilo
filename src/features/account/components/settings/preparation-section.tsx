import { useTranslations } from "use-intl";
import CategoryRow from "@/components/custom/exam-settings/category-row";
import DrivingLicenceField from "@/components/custom/exam-settings/driving-licence-field";
import ExamDateRow from "@/components/custom/exam-settings/exam-date-row";
import ExamOfficeField from "@/components/custom/exam-settings/exam-office-field";
import ExamPassedSwitch from "@/components/custom/exam-settings/exam-passed-switch";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import useProgress from "@/lib/progress/use-progress";

interface IPreparationSectionProps {
	/** Whether the choices follow the learner to other devices; null while that is not known yet, so no hint shows. */
	synced: boolean | null;
}

export default function PreparationSection({
	synced,
}: IPreparationSectionProps) {
	const t = useTranslations("settings.preparation");
	const { progress } = useProgress();
	// Without a date there is nothing to finish, unless the exam was marked passed before the date was cleared and the switch must stay reachable.
	const showPassed = progress.examDate !== null || progress.passedAt !== null;

	return (
		<SettingsSection
			id="priprema"
			title={t("title")}
			hint={
				synced === null ? undefined : t(synced ? "syncedHint" : "localHint")
			}
		>
			<CategoryRow />
			<DrivingLicenceField className="py-3" />
			<ExamDateRow />
			<ExamOfficeField />
			{showPassed && <ExamPassedSwitch className="py-3" />}
		</SettingsSection>
	);
}
