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
import {
	installActionLabel,
	installSheetDescription,
} from "@/components/custom/pwa/install-copy";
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

const ICON_CLASS = "inline size-5 text-primary";

function Bold({ children }: { children: ReactNode }) {
	return <span className="font-medium">{children}</span>;
}

const CONFIRM_ADD = (
	<>
		Potvrdi s <Bold>Dodaj</Bold>.
	</>
);

const CONFIRM_INSTALL = (
	<>
		Potvrdi s <Bold>Instaliraj</Bold>.
	</>
);

// iOS 26 moved Podijeli behind the ... beside the address bar, so both layouts are named.
const IOS_STEPS: ReactNode[] = [
	<>
		Dodirni <Ellipsis className={ICON_CLASS} aria-hidden="true" /> pored adresne
		trake, pa <SquareArrowUp className={ICON_CLASS} aria-hidden="true" />{" "}
		<Bold>Podijeli</Bold>. Na starijim iPhoneima <Bold>Podijeli</Bold> je odmah
		u alatnoj traci.
	</>,
	<>
		Klizi prema dolje kroz izbornik i odaberi{" "}
		<Plus className={ICON_CLASS} aria-hidden="true" />{" "}
		<Bold>Dodaj na početni zaslon</Bold>.
	</>,
	CONFIRM_ADD,
];

const MAC_SAFARI_STEPS: ReactNode[] = [
	<>
		Otvori izbornik <Bold>Datoteka</Bold> u traci izbornika na vrhu zaslona.
	</>,
	<>
		Odaberi <Dock className={ICON_CLASS} aria-hidden="true" />{" "}
		<Bold>Dodaj u Dock</Bold>.
	</>,
	CONFIRM_ADD,
];

// Chrome is merging the two entries and Firefox only has the latter, so both names are given.
const ANDROID_STEPS: ReactNode[] = [
	<>
		Dodirni <EllipsisVertical className={ICON_CLASS} aria-hidden="true" /> za
		izbornik preglednika.
	</>,
	<>
		Odaberi <Download className={ICON_CLASS} aria-hidden="true" />{" "}
		<Bold>Instaliraj aplikaciju</Bold> ili <Bold>Dodaj na početni zaslon</Bold>,
		ovisno o pregledniku.
	</>,
	CONFIRM_INSTALL,
];

// No "home screen" on a desktop: the address-bar icon is the quick route, and the menu entry sits under a submenu.
const DESKTOP_STEPS: ReactNode[] = [
	<>
		Klikni <MonitorDown className={ICON_CLASS} aria-hidden="true" /> na desnoj
		strani adresne trake.
	</>,
	<>
		Ako te ikone nema, otvori{" "}
		<EllipsisVertical className={ICON_CLASS} aria-hidden="true" /> izbornik pa{" "}
		<Bold>Spremi i podijeli</Bold> ›{" "}
		<Bold>Instaliraj stranicu kao aplikaciju</Bold>.
	</>,
	CONFIRM_INSTALL,
];

const STEPS_BY_PLATFORM = {
	ios: IOS_STEPS,
	macSafari: MAC_SAFARI_STEPS,
	android: ANDROID_STEPS,
	desktop: DESKTOP_STEPS,
} satisfies Record<InstallPlatform, ReactNode[]>;

/** Manual steps for when there is no native prompt; a share sheet, a menu bar, a phone menu and an address-bar icon are four different things to press. */
export default function InstallInstructionsSheet({
	open,
	onOpenChange,
	platform,
}: IInstallInstructionsSheetProps) {
	const steps = STEPS_BY_PLATFORM[platform];

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] px-5 pt-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
			>
				<SheetScrollBody>
					<SheetTitle className="font-serif text-xl">
						{installActionLabel(platform)}
					</SheetTitle>
					<SheetDescription className="mt-1">
						{installSheetDescription(platform)}
					</SheetDescription>

					<ol className="mt-5 flex flex-col gap-4">
						{steps.map((step, index) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: the lists are fixed
							<li key={index} className="flex items-center gap-3">
								<span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
									{index + 1}
								</span>
								<span>{step}</span>
							</li>
						))}
					</ol>

					<SheetClose asChild>
						<Button className="mt-6 h-12 w-full rounded-full text-[1rem] font-semibold">
							Gotovo
						</Button>
					</SheetClose>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
