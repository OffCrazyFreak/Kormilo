import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import useSubscribedHere from "@/features/account/hooks/use-subscribed-here";
import { IS_IOS_APP } from "@/lib/native/ios-app";

interface IReminderHereNoticeProps {
	registeredEndpoints: string[];
	disabled: boolean;
	onEnableHere: () => void;
}

/** The reminder is on for the account, but this browser has no subscription, so nothing would arrive here. */
export default function ReminderHereNotice({
	registeredEndpoints,
	disabled,
	onEnableHere,
}: IReminderHereNoticeProps) {
	const t = useTranslations("account.reminders");
	const subscribedHere = useSubscribedHere(registeredEndpoints);

	if (subscribedHere !== false) {
		return null;
	}

	return (
		<div className="py-3">
			<p className="text-[0.95rem] leading-relaxed text-muted-foreground">
				{t(IS_IOS_APP ? "notHereApp" : "notHere")}
			</p>
			<Button
				type="button"
				variant="outline"
				disabled={disabled}
				onClick={onEnableHere}
				className="mt-3"
			>
				{t("enableHere")}
			</Button>
		</div>
	);
}
