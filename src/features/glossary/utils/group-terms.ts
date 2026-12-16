import type { ICourseTerm } from "@/content/course-types";
import type { Locale } from "@/lib/i18n/locales";
import { fold } from "@/lib/search/search-text";

interface ITermGroup {
	letter: string;
	terms: ICourseTerm[];
}

// Keep accented heading letters where the alphabet gives them a separate place.
const ACCENTED_HEADINGS: Partial<Record<Locale, Record<string, string>>> = {
	sl: { Č: "Č", Š: "Š", Ž: "Ž" },
	hu: { Ö: "Ö", Ő: "Ö", Ü: "Ü", Ű: "Ü" },
};

function groupLetter(term: string, locale: Locale): string {
	const first = term.charAt(0);

	if (!/\p{L}/u.test(first)) {
		return "0-9";
	}

	const upper = first.toUpperCase();
	if (locale === "hr") {
		return upper;
	}

	return (
		ACCENTED_HEADINGS[locale]?.[upper] ?? fold(first).charAt(0).toUpperCase()
	);
}

/** The terms in alphabetical order, under their first letter. */
export function groupTerms(terms: ICourseTerm[], locale: Locale): ITermGroup[] {
	const collator = new Intl.Collator(locale);
	const groups = new Map<string, ICourseTerm[]>();

	for (const term of [...terms].sort((first, second) =>
		collator.compare(first.term, second.term),
	)) {
		const letter = groupLetter(term.term, locale);

		groups.set(letter, [...(groups.get(letter) ?? []), term]);
	}

	return [...groups].map(([letter, members]) => ({ letter, terms: members }));
}
