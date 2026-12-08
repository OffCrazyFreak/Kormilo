import { useTranslations } from "use-intl";
import SwitchRow from "@/components/custom/form/switch-row";
import { setDrivingLicence } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IDrivingLicenceFieldProps {
	className?: string;
}

/** Only category B examines first aid, so the question is asked only there. */
export default function DrivingLicenceField({
	className,
}: IDrivingLicenceFieldProps) {
	const { progress, level, update } = useProgress();
	const t = useTranslations("examSettings.drivingLicence");

	if (level !== "B") {
		return null;
	}

	return (
		<div className={className}>
			<SwitchRow
				title={t("title")}
				description={t("description")}
				checked={progress.hasDrivingLicence === true}
				onCheckedChange={(checked) =>
					update((current) => setDrivingLicence(current, checked))
				}
			/>
		</div>
	);
}
