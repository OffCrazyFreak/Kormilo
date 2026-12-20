import { Anchor, Flag, Gift, Terminal } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";

// Google Play forbids hidden, undocumented features, so every little extra is listed here.
const ITEMS = [
	{ id: "facts", Icon: Anchor },
	{ id: "seasonal", Icon: Gift },
	{ id: "celebration", Icon: Flag },
	{ id: "console", Icon: Terminal },
] as const;

/** Postavke row that opens the list of small surprises. */
export default function CuriousRow() {
	const [open, setOpen] = useState(false);
	const t = useTranslations("surprises.list");
	const tCommon = useTranslations("common");

	return (
		<>
			<SettingRow title={t("title")} description={t("description")}>
				<Button type="button" variant="outline" onClick={() => setOpen(true)}>
					{t("action")}
				</Button>
			</SettingRow>

			<Sheet open={open} onOpenChange={setOpen}>
				<SheetContent
					side="bottom"
					className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
				>
					<SheetScrollBody>
						<SheetTitle className="font-serif text-xl">
							{t("sheetTitle")}
						</SheetTitle>
						<SheetDescription className="mt-1">
							{t("sheetDescription")}
						</SheetDescription>

						<ul className="mt-4 flex flex-col gap-4">
							{ITEMS.map(({ id, Icon }) => (
								<li key={id} className="flex items-start gap-3">
									<span className="grid size-8 shrink-0 place-items-center rounded-full bg-emphasis/10 text-emphasis">
										<Icon aria-hidden="true" className="size-4" />
									</span>
									<span>{t(`items.${id}`)}</span>
								</li>
							))}
						</ul>

						<SheetClose asChild>
							<Button size="primary" className="mt-4 w-full text-[1rem]">
								{tCommon("done")}
							</Button>
						</SheetClose>
					</SheetScrollBody>
				</SheetContent>
			</Sheet>
		</>
	);
}
