import { useEffect, useState } from "react";
import LoginNudgeSlot from "@/components/custom/login-nudge/login-nudge-slot";
import SupportDialog from "@/components/custom/support/support-dialog";
import {
	recordSupportEvent,
	SUPPORT_URL,
	weeklySupportDue,
} from "@/components/custom/support/support-rules";
import useProgress from "@/lib/progress/use-progress";

interface IPracticePromptProps {
	offerLogin?: boolean;
}

export default function PracticePrompt({
	offerLogin = false,
}: IPracticePromptProps) {
	const { progress, update } = useProgress();
	// Keep one prompt for this summary even after recording that it opened.
	const [support] = useState(() => weeklySupportDue(progress, Date.now()));
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!SUPPORT_URL) {
			return;
		}

		if (!support) {
			update((current) => recordSupportEvent(current, "practice", Date.now()));
			return;
		}

		const timer = setTimeout(() => {
			if (
				document.querySelector(
					':is([role="dialog"], [role="alertdialog"])[data-state="open"]',
				)
			) {
				return;
			}

			const now = Date.now();
			let show = false;
			update((current) => {
				show = weeklySupportDue(current, now);
				return show ? recordSupportEvent(current, "weekly", now) : current;
			});

			if (show) {
				setOpen(true);
			}
		}, 800);

		return () => clearTimeout(timer);
	}, [support, update]);

	if (!support) {
		return offerLogin ? <LoginNudgeSlot trigger="practice-set" /> : null;
	}

	return <SupportDialog occasion="weekly" open={open} onOpenChange={setOpen} />;
}
