import { Plus, Store } from "lucide-react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import type { InstallPlatform } from "@/components/custom/pwa/use-install-prompt";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";
import type { AppStore } from "@/lib/pwa/app-stores";

interface IInstallChoiceSheetProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	platform: InstallPlatform;
	store: AppStore;
	onStore: () => void;
	onBrowser: () => void;
	onClosed: (event: Event) => void;
}

/** Lets the learner pick the store app or the web app; laid out like the install steps sheet. */
export default function InstallChoiceSheet({
	open,
	onOpenChange,
	platform,
	store,
	onStore,
	onBrowser,
	onClosed,
}: IInstallChoiceSheetProps) {
	const t = useTranslations("pwa");

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
				onCloseAutoFocus={onClosed}
			>
				<SheetScrollBody>
					<SheetTitle className="font-serif text-xl">
						{t("choice.title")}
					</SheetTitle>
					<SheetDescription className="mt-1">
						{t("choice.description")}
					</SheetDescription>

					<div className="mt-4 flex flex-col gap-2">
						<Button
							size="primary"
							className="w-full text-[1rem]"
							onClick={onStore}
						>
							<Store aria-hidden="true" className="size-4" />
							{t(`store.action.${store}`)}
						</Button>
						<p className="text-sm text-muted-foreground">
							{t("choice.storeHint")}
						</p>
					</div>

					<div className="mt-4 flex flex-col gap-2">
						<Button
							size="primary"
							variant="outline"
							className="w-full text-[1rem]"
							onClick={onBrowser}
						>
							<Plus aria-hidden="true" className="size-4" />
							{t(`action.${installDevice(platform)}`)}
						</Button>
						<p className="text-sm text-muted-foreground">
							{t("choice.browserHint")}
						</p>
					</div>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
