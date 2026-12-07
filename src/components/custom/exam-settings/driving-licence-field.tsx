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

	if (level !== "B") {
		return null;
	}

	return (
		<div className={className}>
			<SwitchRow
				title="Imaš vozačku dozvolu?"
				description="Na ispitu B te oslobađa prve pomoći, pa je izostavljamo iz probnih ispita i procjene spremnosti."
				checked={progress.hasDrivingLicence === true}
				onCheckedChange={(checked) =>
					update((current) => setDrivingLicence(current, checked))
				}
			/>
		</div>
	);
}
