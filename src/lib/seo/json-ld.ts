import { absoluteUrl, SITE_NAME } from "@/lib/seo/site";

interface IBreadcrumb {
	name: string;
	path: string;
}

export interface IJsonLdScript {
	type: string;
	children: string;
}

// The data goes inside a script element, so "<" is escaped to keep a title from closing it early.
function jsonLdScript(data: Record<string, unknown>): IJsonLdScript {
	return {
		type: "application/ld+json",
		children: JSON.stringify(data).replaceAll("<", "\\u003c"),
	};
}

export function webSiteJsonLd() {
	return jsonLdScript({
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: SITE_NAME,
		url: absoluteUrl("/"),
	});
}

export function breadcrumbJsonLd(crumbs: IBreadcrumb[]) {
	return jsonLdScript({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: crumbs.map((crumb, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: crumb.name,
			item: absoluteUrl(crumb.path),
		})),
	});
}
