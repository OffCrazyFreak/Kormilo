// Canonical links and the sitemap use this fixed origin, never the request host, so previews cannot claim to be the real site.
export const SITE_ORIGIN = "https://einstruktor.netlify.app";

export const SITE_NAME = "eInstruktor";

export const SHARE_IMAGE = {
	path: "/og-image.png",
	width: 1200,
	height: 630,
	alt: "eInstruktor: besplatna priprema za ispit za voditelja brodice",
} as const;

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_ORIGIN).href;
}
