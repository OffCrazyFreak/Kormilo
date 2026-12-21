import { resolve } from "node:path";
import "./alias-loader.mjs";
import { DEFAULT_LOCALE, LOCALES } from "../src/lib/i18n/locales.ts";

const { COURSE_SLUG } = await import("@/content/active-course");

export { COURSE_SLUG };

export const ROOT = resolve("src/content", COURSE_SLUG);
export const TRANSLATED_LOCALES = LOCALES.filter(
	(locale) => locale !== DEFAULT_LOCALE,
);

export async function loadModules() {
	const { default: base } = await import("@/content/base-course");
	const { TRANSLATIONS } = await import("@/content/active-course-loaders");
	const modules = { base };

	for (const locale of TRANSLATED_LOCALES) {
		modules[locale] = (await TRANSLATIONS[locale]()).default;
	}

	return modules;
}

// Keys whose values are texts a translator changes; the check and the review packs both read exactly these.
export const TEXT_KEYS = new Set([
	"title",
	"summary",
	"markdown",
	"caption",
	"columns",
	"rows",
	"items",
	"cheatSheet",
	"prompt",
	"text",
	"explanation",
	"ruleRef",
	"answer",
	"correction",
	"ref",
	"when",
	"name",
	"term",
	"definition",
]);

// Texts that belong to one language alone (other names of a glossary term), so their number may differ from the Croatian.
export const OWN_KEYS = new Set(["aka"]);
