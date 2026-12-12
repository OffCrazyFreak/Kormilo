import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import LevelForm from "@/components/custom/app-shell/level-form";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";

interface ILevelSheetProps {
	/** The element that opens the sheet, such as the level chip. */
	children: ReactNode;
}

export default function LevelSheet({ children }: ILevelSheetProps) {
	const t = useTranslations("appShell.levelSheet");
	const tCommon = useTranslations("common");

	return (
		<Sheet>
			<SheetTrigger asChild>{children}</SheetTrigger>

			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
			>
				<SheetScrollBody>
					{/* Leaves room on the right for the close button, so a long title never runs under it. */}
					<div className="pr-12">
						<SheetTitle className="font-serif text-xl">{t("title")}</SheetTitle>
						<SheetDescription className="mt-1">
							{t("description")}
						</SheetDescription>
					</div>

					<LevelForm className="mt-4" />

					<SheetClose asChild>
						<Button className="mt-4 h-12 w-full rounded-full text-[1rem] font-semibold">
							{tCommon("done")}
						</Button>
					</SheetClose>

					<p className="mt-4 text-center text-[0.85rem] text-muted-foreground">
						{t.rich("settingsLink", {
							link: (chunks) => (
								<SheetClose asChild>
									<Link
										to="/postavke"
										className="font-semibold text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
									>
										{chunks}
									</Link>
								</SheetClose>
							),
						})}
					</p>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
