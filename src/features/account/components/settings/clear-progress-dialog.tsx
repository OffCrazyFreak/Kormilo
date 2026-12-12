import { toast } from "sonner";
import { useTranslations } from "use-intl";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import DangerTrigger from "@/features/account/components/settings/danger-trigger";
import { browserBaselineStorage } from "@/features/account/utils/sync-baseline";
import { EMPTY_PROGRESS } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";

/** Wipes the progress kept in this browser, for a learner without an account. */
export default function ClearProgressDialog() {
	const t = useTranslations("settings.account.clear");
	const { update } = useProgress();

	function handleConfirm() {
		// The sync record of an earlier account goes too, so signing in again cannot push the emptied values over that account's.
		browserBaselineStorage.clear();
		update(() => EMPTY_PROGRESS);
		toast.success(t("dialog.done"));
	}

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<DangerTrigger>{t("trigger")}</DangerTrigger>
			</AlertDialogTrigger>

			<AlertDialogContent className="rounded-[0.9rem] p-4">
				<AlertDialogHeader className="text-left">
					<AlertDialogTitle className="font-serif text-xl">
						{t("dialog.title")}
					</AlertDialogTitle>
					<AlertDialogDescription className="text-[0.95rem] leading-relaxed">
						{t("dialog.description")}
					</AlertDialogDescription>
				</AlertDialogHeader>

				<AlertDialogFooter className="mt-2">
					<AlertDialogCancel className="h-12 rounded-full text-[0.95rem] font-semibold">
						{t("dialog.cancel")}
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={handleConfirm}
						className="h-12 rounded-full bg-destructive text-[0.95rem] font-semibold text-white hover:bg-destructive/90"
					>
						{t("dialog.confirm")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
