import { LOCALES, stripLocale } from "@/lib/i18n/locales";

// Pages outside the app screens. They never read the course, so the browser does not download it for them.
const SITE_PATHS = ["/", "/privatnost", "/uvjeti", "/vizuali", "/offline"];

/** True for an address whose page needs the course, so the browser loads it before it hydrates. */
export function needsCourse(pathname: string): boolean {
	const path = stripLocale(pathname, LOCALES);

	return !SITE_PATHS.includes(path.replace(/\/+$/, "") || "/");
}
