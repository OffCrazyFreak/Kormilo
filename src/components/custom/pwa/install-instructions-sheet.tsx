import {
	Dock,
	Download,
	Ellipsis,
	EllipsisVertical,
	MonitorDown,
	Plus,
	SquareArrowUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import type { InstallPlatform } from "@/components/custom/pwa/use-install-prompt";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";

interface IInstallInstructionsSheetProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	platform: InstallPlatform;
}

const ICON_CLASS = "inline size-5 text-emphasis";

// The tags used inside the step messages: <b> marks the name of a button, the empty ones stand for its icon.
const STEP_TAGS = {
	b: (chunks: ReactNode) => <span className="font-medium">{chunks}</span>,
	more: () => <Ellipsis className={ICON_CLASS} aria-hidden="true" />,
	share: () => <SquareArrowUp className={ICON_CLASS} aria-hidden="true" />,
	add: () => <Plus className={ICON_CLASS} aria-hidden="true" />,
	dock: () => <Dock className={ICON_CLASS} aria-hidden="true" />,
	menu: () => <EllipsisVertical className={ICON_CLASS} aria-hidden="true" />,
	download: () => <Download className={ICON_CLASS} aria-hidden="true" />,
	monitor: () => <MonitorDown className={ICON_CLASS} aria-hidden="true" />,
};

// iOS 26 moved Share behind the ... beside the address bar, so both layouts are named. Chrome is merging its two Android entries and Firefox only has the latter, so both names are given. A desktop has no "home screen": the address-bar icon is the quick route, and the menu entry sits under a submenu.
const STEPS_BY_PLATFORM = {
	ios: ["iosShare", "iosAdd", "confirmAdd"],
	macSafari: ["macFileMenu", "macDock", "confirmAdd"],
	android: ["androidMenu", "androidInstall", "confirmInstall"],
	desktop: ["desktopAddressBar", "desktopMenu", "confirmInstall"],
} as const satisfies Record<InstallPlatform, readonly string[]>;

/** Manual steps for when there is no native prompt; a share sheet, a menu bar, a phone menu and an address-bar icon are four different things to press. */
export default function InstallInstructionsSheet({
	open,
	onOpenChange,
	platform,
}: IInstallInstructionsSheetProps) {
	const steps = STEPS_BY_PLATFORM[platform];
	const t = useTranslations("pwa");
	const tCommon = useTranslations("common");

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
			>
				<SheetScrollBody>
					<SheetTitle className="font-serif text-xl">
						{t(`action.${installDevice(platform)}`)}
					</SheetTitle>
					<SheetDescription className="mt-1">
						{t(`sheetDescription.${installDevice(platform)}`)}
					</SheetDescription>

					<ol className="mt-4 flex flex-col gap-4">
						{steps.map((step, index) => (
							<li key={step} className="flex items-center gap-3">
								<span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emphasis/10 font-semibold text-emphasis">
									{index + 1}
								</span>
								<span>{t.rich(`steps.${step}`, STEP_TAGS)}</span>
							</li>
						))}
					</ol>

					<SheetClose asChild>
						<Button className="mt-4 h-12 w-full rounded-full text-[1rem] font-semibold">
							{tCommon("done")}
						</Button>
					</SheetClose>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
