export const SITE_NAME = "Kormilo";

// Canonical links and analytics use the official site even on previews.
export const SITE_ORIGIN = "https://kormilo.eu";

export const CONTACT_EMAIL = "contact@kormilo.eu";

export const SOURCE_URL = "https://github.com/OffCrazyFreak/Kormilo";
export const REPOSITORY_URL = "https://github.com/OffCrazyFreak/kormilo";
export const ISSUES_URL = `${REPOSITORY_URL}/issues`;
export const LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;

export const APP_ID = "eu.kormilo.app";
export const PLAY_LISTING_URL = `https://play.google.com/store/apps/details?id=${APP_ID}`;

export const APP_ICONS = {
	faviconSvg: "/favicon.svg",
	faviconIco: "/favicon.ico",
	appleTouch: "/brand/icons/apple-touch-icon-180.png",
	regular192: "/brand/icons/icon-192.png",
	regular512: "/brand/icons/icon-512.png",
	maskable192: "/brand/icons/icon-maskable-192.png",
	maskable512: "/brand/icons/icon-maskable-512.png",
	monochrome512: "/brand/icons/icon-monochrome-512.png",
} as const;

export const SHORTCUT_ICONS = {
	lessons: {
		maskable: "/brand/shortcuts/ucenje.png",
		regular: "/brand/shortcuts/ucenje-any.png",
	},
	practice: {
		maskable: "/brand/shortcuts/vjezba.png",
		regular: "/brand/shortcuts/vjezba-any.png",
	},
	exam: {
		maskable: "/brand/shortcuts/ispit.png",
		regular: "/brand/shortcuts/ispit-any.png",
	},
} as const;

export const SHARE_IMAGE_STEM = "/og-image";
