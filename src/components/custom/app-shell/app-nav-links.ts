import type { LinkProps } from "@tanstack/react-router";
import type { AppNavPath } from "@/components/custom/app-shell/app-nav-items";
import type { AreaSlug } from "@/content/types";
import areasIndex from "@/content/voditelj-brodice/areas-index";
import lectureZero from "@/content/voditelj-brodice/lecture-0";
import type { PracticeMode } from "@/features/practice/utils/practice-search";

export interface IAppNavLink {
	label: string;
	link: LinkProps;
	/** Compared with the current path (and `?mode=` on practice sets) to mark the link active; the longest match wins. */
	matchKey: string;
	/** Ties a count to the link; links without one show no badge. */
	badge?: NavBadgeKey;
}

/** What a sub-link counts, so the sidebar can show it without the link knowing the course. */
export type NavBadgeKey =
	| { kind: "area-progress"; area: AreaSlug }
	| { kind: "practice-count"; mode: PracticeMode }
	| { kind: "oral-due" };

/** A section's row: where its label goes and the subpages under its chevron. */
interface IAppNavSection {
	/** The overview page the label links to. */
	overview: LinkProps;
	links: IAppNavLink[];
}

// Each mode opens the same set-up sheet as its card on the practice page, so the learner picks the area, length and level first.
function practiceLink(
	label: string,
	mode: PracticeMode,
	counts = true,
): IAppNavLink {
	return {
		label,
		link: { to: "/vjezba", search: { sheet: mode } },
		matchKey: `/vjezba/serija?mode=${mode}`,
		badge: counts ? { kind: "practice-count", mode } : undefined,
	};
}

const LEARN_LINKS: IAppNavLink[] = [
	{
		label: lectureZero.title,
		link: {
			to: "/ucenje/$area/$lesson",
			params: { area: lectureZero.area, lesson: lectureZero.slug },
		},
		matchKey: `/ucenje/${lectureZero.area}/${lectureZero.slug}`,
	},
	...areasIndex.map((area) => ({
		label: area.title,
		link: { to: "/ucenje/$area", params: { area: area.slug } } as LinkProps,
		matchKey: `/ucenje/${area.slug}`,
		badge: { kind: "area-progress", area: area.slug } as NavBadgeKey,
	})),
];

const PRACTICE_LINKS: IAppNavLink[] = [
	practiceLink("Po područjima", "podrucje", false),
	practiceLink("Sve mješovito", "mjesovito", false),
	practiceLink("Za ponoviti danas", "ponavljanje"),
	practiceLink("Pogrešni odgovori", "pogresni"),
	practiceLink("Slaba područja", "slabo"),
	practiceLink("Označena pitanja", "oznaceno"),
	{
		label: "Usmeni ispit",
		link: { to: "/vjezba/usmeno" },
		matchKey: "/vjezba/usmeno",
		badge: { kind: "oral-due" },
	},
];

const EXAM_LINKS: IAppNavLink[] = [
	{
		label: "Povijest",
		link: { to: "/ispit/povijest" },
		matchKey: "/ispit/povijest",
	},
];

/** Sections that open as an accordion in the sidebar; Početna and Napredak are plain links. The label of each goes to its overview page, the chevron opens the subpages. */
export const APP_NAV_SECTIONS: Partial<Record<AppNavPath, IAppNavSection>> = {
	"/ucenje": { overview: { to: "/ucenje" }, links: LEARN_LINKS },
	"/vjezba": { overview: { to: "/vjezba" }, links: PRACTICE_LINKS },
	"/ispit": { overview: { to: "/ispit" }, links: EXAM_LINKS },
};

function matches(key: string, current: string) {
	return current === key || current.startsWith(`${key}/`);
}

/** The one link that matches the current location best, so a lesson marks its chapter and the overview stays exact. */
export function activeNavLink(
	links: IAppNavLink[],
	current: string,
): IAppNavLink | undefined {
	return links
		.filter((link) => matches(link.matchKey, current))
		.sort((first, second) => second.matchKey.length - first.matchKey.length)[0];
}
