import type { InstallPlatform } from "@/components/custom/pwa/use-install-prompt";

/** Picks the install wording: a desktop has no home screen; shared so the banner, card and sheet agree. */
export default function installDevice(
	platform: InstallPlatform,
): "desktop" | "mobile" {
	return platform === "desktop" || platform === "macSafari"
		? "desktop"
		: "mobile";
}
