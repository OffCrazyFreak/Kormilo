import { useState } from "react";
import { useTranslations } from "use-intl";
import SwitchRow from "@/components/custom/form/switch-row";
import SupportDialog from "@/components/custom/support/support-dialog";
import {
	canShowPassRequest,
	recordSupportEvent,
} from "@/components/custom/support/support-rules";
import { setPassed } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IExamPassedSwitchProps {
	className?: string;
}

/** Marks the exam as passed, which ends the countdown, the study day tracking and the reminders. */
export default function ExamPassedSwitch({
	className,
}: IExamPassedSwitchProps) {
	const { progress, update } = useProgress();
	const [open, setOpen] = useState(false);
	const t = useTranslations("examSettings.passed");

	return (
		<div className={className}>
			<SwitchRow
				title={t("title")}
				description={t("description")}
				checked={progress.passedAt !== null}
				onCheckedChange={(passed) => {
					const now = Date.now();
					let show = false;

					update((current) => {
						const next = setPassed(current, passed, now);
						show = passed && next !== current && canShowPassRequest(current);
						return show ? recordSupportEvent(next, "passed", now) : next;
					});

					if (show) {
						setOpen(true);
					}
				}}
			/>
			<SupportDialog occasion="passed" open={open} onOpenChange={setOpen} />
		</div>
	);
}
