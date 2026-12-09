import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";
import isPlainClick from "@/lib/is-plain-click";

interface ILeaveSetSheetProps {
	open: boolean;
	/** Answers already given in this set; they stay saved either way. */
	answered: number;
	onOpenChange: (open: boolean) => void;
	/** Leaving on purpose ends the set, so it is not offered again. */
	onLeave: () => void;
}

export default function LeaveSetSheet({
	open,
	answered,
	onOpenChange,
	onLeave,
}: ILeaveSetSheetProps) {
	const t = useTranslations("practice");

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-w-xl gap-0 rounded-t-[1.6rem] px-5 pt-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
			>
				<SheetTitle className="pr-10 font-serif text-xl">
					{t("leaveSheet.title")}
				</SheetTitle>
				<SheetDescription className="mt-1">
					{t("leaveSheet.description", { count: answered })}
				</SheetDescription>

				<div className="mt-4 flex flex-col gap-2 sm:flex-row-reverse">
					<SheetClose asChild>
						<Button className="h-12 rounded-full text-[1rem] font-semibold sm:flex-1">
							{t("leaveSheet.stay")}
						</Button>
					</SheetClose>
					<Button
						asChild
						variant="outline"
						className="h-12 rounded-full text-[1rem] font-semibold sm:flex-1"
					>
						<Link
							to="/vjezba"
							onClick={(event) => {
								if (isPlainClick(event)) {
									onLeave();
								}
							}}
						>
							{t("leaveSheet.leave")}
						</Link>
					</Button>
				</div>
			</SheetContent>
		</Sheet>
	);
}
