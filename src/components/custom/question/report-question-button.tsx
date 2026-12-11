import { MessageSquareWarning } from "lucide-react";
import { useTranslations } from "use-intl";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface IReportQuestionButtonProps {
	questionId: string;
}

/** A small flag that opens the contact dialog so a learner can tell us a question is wrong. */
export default function ReportQuestionButton({
	questionId,
}: IReportQuestionButtonProps) {
	const t = useTranslations("contact");

	return (
		<Tooltip>
			<ContactDialog questionId={questionId}>
				<TooltipTrigger asChild>
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="-mt-1.5 -mr-2 shrink-0 text-muted-foreground"
						aria-label={t("reportQuestion")}
					>
						<MessageSquareWarning aria-hidden="true" />
					</Button>
				</TooltipTrigger>
			</ContactDialog>

			<TooltipContent>{t("reportQuestion")}</TooltipContent>
		</Tooltip>
	);
}
