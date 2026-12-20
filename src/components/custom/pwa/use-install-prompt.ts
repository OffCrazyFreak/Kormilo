import { useSyncExternalStore } from "react";
import { track } from "@/lib/analytics/track";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import isInAndroidApp from "@/lib/pwa/android-app";
import { storeListingFor } from "@/lib/pwa/app-stores";

interface IBeforeInstallPromptEvent extends Event {
	prompt: () => Promise<void>;
	userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

// iOS Safari exposes a non-standard `navigator.standalone` flag; Chrome on Android adds getInstalledRelatedApps.
interface IExtendedNavigator extends Navigator {
	standalone?: boolean;
	getInstalledRelatedApps?: () => Promise<{ platform: string }[]>;
}

// Where the beforeInteractive script in the root layout stashes the event it catches before hydration.
declare global {
	interface Window {
		__installPrompt?: IBeforeInstallPromptEvent;
	}
}

// Beyond standalone: the spec falls back to minimal-ui, and desktop may report window-controls-overlay.
const INSTALLED_DISPLAY_MODES = [
	"standalone",
	"minimal-ui",
	"fullscreen",
	"window-controls-overlay",
];

function detectStandalone(): boolean {
	return (
		IS_IOS_APP ||
		isInAndroidApp() ||
		INSTALLED_DISPLAY_MODES.some(
			(mode) => window.matchMedia(`(display-mode: ${mode})`).matches,
		) ||
		(window.navigator as IExtendedNavigator).standalone === true
	);
}

// Embedded browsers have no home screen or browser menu, so an install offer is a dead end.
function detectInAppBrowser(): boolean {
	return /FBAN|FBAV|FB_IAB|Instagram|Line|Twitter|TikTok|Snapchat/i.test(
		window.navigator.userAgent,
	);
}

function detectIOS(): boolean {
	const ua = window.navigator.userAgent.toLowerCase();
	const isIPhoneLike = /iphone|ipad|ipod/.test(ua);
	// iPadOS reports as desktop Safari, so detect it via touch points.
	const isIPadOS =
		window.navigator.platform === "MacIntel" &&
		window.navigator.maxTouchPoints > 1;

	return isIPhoneLike || isIPadOS;
}

// Since iOS 16.4 any eligible browser can add to the home screen; webviews still cannot.
function detectIOSInstallCapable(): boolean {
	return detectIOS() && !detectInAppBrowser();
}

// Desktop Safari installs through the menu bar; iPadOS shares its UA, so detectIOS rules it out first.
function detectMacSafari(): boolean {
	const ua = window.navigator.userAgent;

	return (
		!detectIOS() &&
		/Macintosh/.test(ua) &&
		/Safari/.test(ua) &&
		!/Chrome|Chromium|Edg|OPR/.test(ua)
	);
}

/** Four because these are different things to press, and naming the wrong one misleads. */
export type InstallPlatform = "ios" | "macSafari" | "android" | "desktop";

// Chrome's desktop site mode drops Android from the user agent, but client hints still tell.
function runsOnAndroid(platform: InstallPlatform): boolean {
	const hints = (window.navigator as { userAgentData?: { platform?: string } })
		.userAgentData;

	return platform === "android" || hints?.platform === "Android";
}

function detectPlatform(): InstallPlatform {
	if (detectIOS()) return "ios";
	if (detectMacSafari()) return "macSafari";
	if (/Android/i.test(window.navigator.userAgent)) return "android";

	return "desktop";
}

// Firefox on the desktop has no install route at all; Firefox on Android installs fine, hence the split.
function detectNoInstallRoute(): boolean {
	const ua = window.navigator.userAgent;
	const isFirefoxDesktop =
		/Firefox\//.test(ua) && !/Android|Mobile|Tablet/.test(ua);

	// A webview has no home screen to add to and no menu to reach.
	return isFirefoxDesktop || detectInAppBrowser();
}

// Module scope so both banners share one prompt; ready stays false so first paint shows no install UI.
interface IInstallState {
	deferredPrompt: IBeforeInstallPromptEvent | null;
	isInstalled: boolean;
	isIOSInstallCapable: boolean;
	platform: InstallPlatform;
	hasInstallRoute: boolean;
	ready: boolean;
}

const SERVER_STATE: IInstallState = {
	deferredPrompt: null,
	isInstalled: false,
	isIOSInstallCapable: false,
	platform: "desktop",
	// Assumed until detection runs, so nothing flashes an unsupported notice.
	hasInstallRoute: true,
	ready: false,
};

let state: IInstallState = SERVER_STATE;
const listeners = new Set<() => void>();
let initialized = false;

function setState(patch: Partial<IInstallState>) {
	state = { ...state, ...patch };
	for (const listener of listeners) {
		listener();
	}
}

// The stash outlives the module under Fast Refresh, and re-adopting a spent event makes prompt() throw.
function clearPrompt() {
	delete window.__installPrompt;
	setState({ deferredPrompt: null });
}

function init() {
	if (initialized || typeof window === "undefined") return;
	initialized = true;

	// Still needed for events after hydration; the early script only catches the ones before it.
	window.addEventListener("beforeinstallprompt", (event) => {
		event.preventDefault();
		window.__installPrompt = event as IBeforeInstallPromptEvent;
		setState({ deferredPrompt: event as IBeforeInstallPromptEvent });
	});

	window.addEventListener("appinstalled", () => {
		track("app_installed", {});
		clearPrompt();
		setState({ isInstalled: true });
	});

	const isInstalled = detectStandalone();
	const platform = detectPlatform();
	// Only a browser tab on Android can have the Play app beside it; inside an installed app or elsewhere the answer is known.
	const lookup =
		isInstalled || !runsOnAndroid(platform)
			? undefined
			: (window.navigator as IExtendedNavigator).getInstalledRelatedApps;

	setState({
		deferredPrompt: window.__installPrompt ?? null,
		isInstalled,
		isIOSInstallCapable: detectIOSInstallCapable(),
		platform,
		hasInstallRoute: !detectNoInstallRoute(),
		// Held back where the Play app lookup exists, so no install offer flashes before it answers.
		ready: !lookup,
	});

	if (lookup) {
		void detectPlayApp(lookup);
		// A lookup that never answers must not hide the install offer for good.
		window.setTimeout(() => setState({ ready: true }), 2000);
	}
}

// Someone with the Google Play app has Kormilo already, so the browser stops offering to install it.
async function detectPlayApp(
	lookup: NonNullable<IExtendedNavigator["getInstalledRelatedApps"]>,
) {
	try {
		const apps = await lookup.call(window.navigator);

		// An answer after the fallback is dropped, so an install sheet already open is never pulled away.
		if (!state.ready && apps.some((app) => app.platform === "play")) {
			setState({ isInstalled: true });
		}
	} catch {
		// Unsupported contexts reject; the install offer simply stays.
	} finally {
		setState({ ready: true });
	}
}

function subscribe(onChange: () => void) {
	listeners.add(onChange);
	init();

	return () => {
		listeners.delete(onChange);
	};
}

function getSnapshot() {
	return state;
}

function getServerSnapshot() {
	return SERVER_STATE;
}

let prompting = false;

async function promptInstall() {
	const { deferredPrompt } = state;
	if (!deferredPrompt || prompting) return;

	// A flag, because clearing first flips mounted surfaces to manual instructions mid-prompt.
	prompting = true;

	try {
		await deferredPrompt.prompt();

		// prompt() works once, so a dismissal spends it too; clearing here avoids a dead click.
		const { outcome } = await deferredPrompt.userChoice;

		track("install_prompt_answered", { outcome });
	} catch {
		// An already-spent or invalid event rejects; same outcome either way.
	} finally {
		clearPrompt();
		prompting = false;
	}
}

export function useInstallPrompt() {
	const {
		deferredPrompt,
		isInstalled,
		isIOSInstallCapable,
		platform,
		hasInstallRoute,
		ready,
	} = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	const canInstall = deferredPrompt !== null;
	const notInstalled = ready && !isInstalled;
	// A store opens from any browser, webviews included, so it counts as an install route on its own.
	const listing = storeListingFor(platform);
	const hasRoute = hasInstallRoute || listing !== undefined;

	// Ignores the prompt event, because macOS Safari and Firefox on Android still install without it.
	const canShowInstallUI =
		notInstalled &&
		(canInstall || isIOSInstallCapable || listing !== undefined);
	const canPromoteInstall = notInstalled && hasRoute;
	const showUnsupportedNotice = notInstalled && !hasRoute;
	const canInstallFromBrowser = notInstalled && hasInstallRoute;

	return {
		ready,
		canInstall,
		canShowInstallUI,
		canPromoteInstall,
		canInstallFromBrowser,
		showUnsupportedNotice,
		platform,
		listing,
		promptInstall,
	};
}
