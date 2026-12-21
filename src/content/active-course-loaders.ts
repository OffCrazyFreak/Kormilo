import type { ICourse } from "@/content/course-types";
import type { IArea } from "@/content/types";
import {
	localizeAreas,
	localizeCourse,
} from "@/content/voditelj-brodice/localize";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";

type TranslatedLocale = Exclude<Locale, typeof DEFAULT_LOCALE>;

// Each language is its own chunk, so a visitor downloads only the one they read.
export const TRANSLATIONS = {
	en: () => import("@/content/voditelj-brodice/translations/en"),
	de: () => import("@/content/voditelj-brodice/translations/de"),
	it: () => import("@/content/voditelj-brodice/translations/it"),
	sl: () => import("@/content/voditelj-brodice/translations/sl"),
	hu: () => import("@/content/voditelj-brodice/translations/hu"),
} satisfies Record<TranslatedLocale, unknown>;

const AREA_TRANSLATIONS = {
	en: () => import("@/content/voditelj-brodice/translations/en/areas"),
	de: () => import("@/content/voditelj-brodice/translations/de/areas"),
	it: () => import("@/content/voditelj-brodice/translations/it/areas"),
	sl: () => import("@/content/voditelj-brodice/translations/sl/areas"),
	hu: () => import("@/content/voditelj-brodice/translations/hu/areas"),
} satisfies Record<TranslatedLocale, unknown>;

export async function buildCourse(locale: Locale): Promise<ICourse> {
	const { default: base } = await import("@/content/base-course");

	if (locale === DEFAULT_LOCALE) {
		return base;
	}

	const { default: translation } = await TRANSLATIONS[locale]();

	return localizeCourse(base, translation);
}

export async function buildAreas(locale: Locale): Promise<IArea[]> {
	const { default: base } = await import(
		"@/content/voditelj-brodice/areas-index"
	);

	if (locale === DEFAULT_LOCALE) {
		return base;
	}

	const { default: translation } = await AREA_TRANSLATIONS[locale]();

	return localizeAreas(base, translation);
}
