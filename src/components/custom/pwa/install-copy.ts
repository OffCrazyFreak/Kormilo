import type { InstallPlatform } from "@/components/custom/pwa/use-install-prompt";

/** A desktop has no home screen; shared so the banner, card and sheet agree. */
export function isDesktopPlatform(platform: InstallPlatform): boolean {
	return platform === "desktop" || platform === "macSafari";
}

export function installActionLabel(platform: InstallPlatform): string {
	return isDesktopPlatform(platform)
		? "Instaliraj aplikaciju"
		: "Dodaj na početni zaslon";
}

export function installPitch(platform: InstallPlatform): string {
	return isDesktopPlatform(platform)
		? "Instaliraj eInstruktor za brži pristup."
		: "Dodaj eInstruktor na početni zaslon za brži pristup.";
}

export const INSTALL_CLOSE_LABEL = "Zatvori";
export const INSTALL_UNSUPPORTED_TITLE =
	"Ovaj preglednik ne podržava instalaciju";
export const INSTALL_UNSUPPORTED_TEXT =
	"Otvori eInstruktor u drugom pregledniku, npr. Google Chromeu, da ga dodaš na uređaj.";
export const INSTALL_PERK_TITLE = "Instaliraj kao aplikaciju";

export function installPerkText(platform: InstallPlatform): string {
	return isDesktopPlatform(platform)
		? "Bez preuzimanja iz trgovine aplikacija: instaliraj eInstruktor izravno iz preglednika."
		: "Bez preuzimanja iz trgovine aplikacija: dodaj eInstruktor na početni zaslon izravno iz preglednika.";
}

export function installSheetDescription(platform: InstallPlatform): string {
	return isDesktopPlatform(platform)
		? "Instaliraj eInstruktor na računalo u nekoliko koraka."
		: "Dodaj eInstruktor na početni zaslon u nekoliko koraka.";
}
