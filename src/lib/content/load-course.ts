import { buildAreas, buildCourse } from "@/content/active-course-loaders";
import type { ICourse } from "@/content/course-types";
import type { IArea } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";

const courses = new Map<Locale, ICourse>();
const pending = new Map<Locale, Promise<ICourse>>();
const areaLists = new Map<Locale, Promise<IArea[]>>();

/** The whole course in one language: lessons, questions and cards. Large, so only the app screens load it. */
export function loadCourse(locale: Locale): Promise<ICourse> {
	const known = pending.get(locale);

	if (known) {
		return known;
	}

	const started = buildCourse(locale).then(
		(course) => {
			courses.set(locale, course);

			return course;
		},
		(error) => {
			// A failed download is not kept, so the next try starts again.
			pending.delete(locale);

			throw error;
		},
	);

	pending.set(locale, started);

	return started;
}

/** The course once `loadCourse` has finished; the app screens wait for it before they render. */
export function loadedCourse(locale: Locale): ICourse {
	const course = courses.get(locale);

	if (!course) {
		throw new Error(`The course for ${locale} is not loaded yet`);
	}

	return course;
}

/** The area names and summaries for the landing page and the navigation; small, so every page can load them. */
export function loadAreas(locale: Locale): Promise<IArea[]> {
	const known = areaLists.get(locale) ?? buildAreas(locale);

	areaLists.set(locale, known);
	known.catch(() => areaLists.delete(locale));

	return known;
}
